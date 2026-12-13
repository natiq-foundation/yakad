import assert from "node:assert/strict";
import { existsSync, readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import test from "node:test";
import { selectNavigationSlot } from "../src/NavigationSuite/navigation-slot";
import { createWindowClassCss } from "../src/Theme/layout/window-media";
import { layoutTokens } from "../src/Theme/layout/tokens";
import { actionsTokens } from "../src/Theme/component/Actions/tokens";
import { flattenTokens } from "../src/Theme/utils/css";

const read = (path: string) => readFileSync(path, "utf8");
const rootExports = read("src/client.ts");
const layoutExports = read("src/Layout/index.ts");
const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
const actionCss = read("src/ActionControls.module.css");
const carouselCss = read("src/Carousel/Carousel.module.css");
const navigationSuiteCss = read("src/NavigationSuite/NavigationSuite.module.css");
const themeCssTokens = read("src/Theme/component/css-tokens.ts");
const themeGenerator = read("src/Theme/generator.ts");

const components = [
    { name: "ToggleButton", file: "src/ToggleButton/ToggleButton.tsx", entry: "src/ToggleButton/index.ts", client: true },
    { name: "FloatingActionButton", file: "src/FloatingActionButton/FloatingActionButton.tsx", entry: "src/FloatingActionButton/index.ts", client: true },
    { name: "FabMenu", file: "src/FloatingActionButton/FabMenu.tsx", entry: "src/FloatingActionButton/index.ts", client: true },
    { name: "SplitButton", file: "src/SplitButton/SplitButton.tsx", entry: "src/SplitButton/index.ts", client: true },
    { name: "Toolbar", file: "src/Toolbar/Toolbar.tsx", entry: "src/Toolbar/index.ts", client: true },
    { name: "Carousel", file: "src/Carousel/Carousel.tsx", entry: "src/Carousel/index.ts", client: true },
    { name: "NavigationSuite", file: "src/NavigationSuite/NavigationSuite.tsx", entry: "src/NavigationSuite/index.ts", client: true },
];

test("Phase 6 action and navigation components have public entry points", () => {
    for (const component of components) {
        const source = read(component.file);
        assert.ok(existsSync(component.entry), `${component.name} must have an entry point`);
        if (component.client) {
            assert.match(source, /^"use client";/, `${component.name} must declare a client boundary`);
        } else {
            assert.doesNotMatch(source, /^"use client";/, `${component.name} should remain server-compatible`);
        }
    }
    for (const name of ["ToggleButton", "FloatingActionButton", "SplitButton", "Toolbar", "Carousel"]) {
        assert.ok(rootExports.includes(`export * from "./${name}";`), `${name} must be exported from @yakad/ui/client`);
    }
    assert.ok(rootExports.includes('export * from "./FloatingActionButton";'));
    assert.ok(rootExports.includes('export * from "./Layout/AppBar";'));
    assert.ok(rootExports.includes('export * from "./NavigationSuite";'));
    assert.doesNotMatch(layoutExports, /NavigationSuite/);
    assert.match(layoutExports, /export \{ Footer \}/);
    assert.doesNotMatch(layoutExports, /export \* from "\.\/AppBar"/);
});

test("expressive actions and navigation tokens are connected to the public theme generator", () => {
    assert.match(themeCssTokens, /actions: publishComponentTokens\(actionsCssTokens\)/);
    assert.match(themeGenerator, /themeTokens\.component\.actions/);
    assert.match(themeGenerator, /"--md-comp-actions"/);
    const variables = flattenTokens(actionsTokens, "--md-comp-actions");
    for (const token of Object.keys(variables)) {
        assert.ok(actionCss.includes(token) || carouselCss.includes(token) || navigationSuiteCss.includes(token) || read("src/Layout/NavigationRail/NavigationRail.module.css").includes(token), `action styles must consume ${token}`);
    }
});

test("toggle, FAB, split-button, and toolbar styles use semantic Material roles", () => {
    for (const token of [
        "--md-sys-color-primary-container",
        "--md-sys-color-on-primary-container",
        "--md-sys-color-secondary-container",
        "--md-sys-color-on-surface",
        "--md-sys-shape-corner",
        "--md-sys-elevation-level",
        "--md-sys-motion-duration",
    ]) {
        assert.ok(actionCss.includes(token), `action styles must reference ${token}`);
    }
    assert.match(actionCss, /prefers-reduced-motion/);
    assert.match(actionCss, /forced-colors/);
});

test("carousel provides scroll snapping, reduced-motion behavior, and accessible slide controls", () => {
    const source = read("src/Carousel/Carousel.tsx");
    assert.match(source, /aria-roledescription="carousel"/);
    assert.match(source, /aria-roledescription="slide"/);
    assert.match(source, /aria-label=\{label\}/);
    assert.match(source, /ResizeObserver/);
    assert.match(source, /prefers-reduced-motion/);
    assert.match(carouselCss, /scroll-snap-type/);
    assert.match(carouselCss, /prefers-reduced-motion/);
});

test("NavigationSuite mounts only the slot that fits the window", () => {
    const source = read("src/NavigationSuite/NavigationSuite.tsx");
    const slot = read("src/NavigationSuite/navigation-slot.ts");
    assert.match(source, /useSyncExternalStore/);
    assert.match(source, /getServerWindowWidthSizeClass/);
    assert.match(source, /selectNavigationSlot/);
    assert.match(slot, /return "compact"/);
    assert.match(slot, /matchMedia/);
    assert.doesNotMatch(source, /data-has-extra-large/);
    assert.doesNotMatch(navigationSuiteCss, /display:\s*none/);
    assert.equal(selectNavigationSlot("compact", { compact: "bar", medium: "rail", expanded: "drawer" }), "compact");
    assert.equal(selectNavigationSlot("medium", { compact: "bar", medium: "rail", expanded: "drawer" }), "medium");
    assert.equal(selectNavigationSlot("large", { compact: "bar", expanded: "drawer" }), "expanded");
    assert.equal(selectNavigationSlot("extraLarge", { large: "wide" }), "large");
    assert.equal(selectNavigationSlot("medium", { expanded: "drawer" }), undefined);
    const windowCss = createWindowClassCss();
    for (const width of Object.values(layoutTokens.breakpoint)) {
        assert.ok(windowCss.includes(`min-width: ${width}`), `window sheet misses ${width}`);
    }
    assert.match(slot, new RegExp(`min-width: \\$\\{width\\}px`));
});

test("NavigationSuite server markup includes one slot", async () => {
    const nodeRequire = createRequire(import.meta.url);
    const esbuild = nodeRequire("esbuild") as typeof import("esbuild");
    const outfile = join(process.cwd(), "tests/.navigation-suite-render.cjs");

    await esbuild.build({
        stdin: {
            contents: `
                import { renderToString } from "react-dom/server";
                import { NavigationSuite } from "./src/NavigationSuite/NavigationSuite.tsx";
                export const html = renderToString(
                    <NavigationSuite
                        bar={<nav id="bar-slot">Bar</nav>}
                        rail={<nav id="rail-slot">Rail</nav>}
                        drawer={<nav id="drawer-slot">Drawer</nav>}
                    />,
                );
            `,
            resolveDir: process.cwd(),
            loader: "tsx",
        },
        bundle: true,
        format: "cjs",
        platform: "node",
        outfile,
        jsx: "automatic",
        plugins: [
            {
                name: "css-modules",
                setup(build) {
                    build.onLoad({ filter: /\.css$/ }, () => ({
                        contents: "const classes = new Proxy({}, { get(_target, key) { return typeof key === 'string' ? key : undefined; } }); export default classes;",
                        loader: "js",
                    }));
                },
            },
        ],
    });

    let html = "";
    try {
        html = (nodeRequire(outfile) as { html: string }).html;
    } finally {
        rmSync(outfile, { force: true });
    }

    assert.match(html, /id="bar-slot"/);
    assert.doesNotMatch(html, /id="rail-slot"/);
    assert.doesNotMatch(html, /id="drawer-slot"/);
});

test("navigation components expose label visibility, rail sizes, and FlexibleAppBar", () => {
    const navigation = read("src/Navigation/Navigation.tsx");
    const rail = read("src/Layout/NavigationRail/NavigationRail.tsx");
    const flexible = read("src/Layout/AppBar/FlexibleAppBar.tsx");
    assert.match(navigation, /labelVisibility\?: "always" \| "selected" \| "never"/);
    assert.match(navigation, /data-label-visibility=\{labelVisibility\}/);
    const navigationCss = read("src/Navigation/NavigationBar.module.css");
    assert.match(navigationCss, /calc\(var\(--md-comp-navigation-bar-common-container-height\) \* 1px\)/);
    assert.match(navigationCss, /calc\(var\(--md-comp-navigation-bar-common-item-icon-size\) \* 1px\)/);
    assert.match(navigationCss, /calc\(var\(--md-comp-navigation-bar-vertical-container-between-space\) \* 1px\)/);
    assert.match(navigation, /ShortNavigationBar/);
    assert.match(rail, /size\?: "compact" \| "standard" \| "wide"/);
    assert.match(rail, /labelVisibility/);
    assert.match(flexible, /^"use client";/);
    assert.match(flexible, /trackScroll/);
    assert.match(flexible, /subtitle\?/);
    assert.ok(existsSync("src/Layout/AppBar/FlexibleAppBar.module.css"));
});

test("Phase 6 test suite is included in the package test command", () => {
    assert.match(packageJson.scripts["test:tokens"], /actions-navigation\.test\.ts/);
});
