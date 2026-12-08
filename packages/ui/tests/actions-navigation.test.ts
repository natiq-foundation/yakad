import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { actionsTokens } from "../src/Theme/component/Actions/tokens";
import { flattenTokens } from "../src/Theme/utils/css";

const read = (path: string) => readFileSync(path, "utf8");
const rootExports = read("src/index.ts");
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
    { name: "NavigationSuite", file: "src/NavigationSuite/NavigationSuite.tsx", entry: "src/NavigationSuite/index.ts", client: false },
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
        assert.ok(rootExports.includes(`export * from "./${name}";`), `${name} must be exported from the package root`);
    }
    assert.ok(rootExports.includes('export * from "./FloatingActionButton";'));
    assert.ok(layoutExports.includes('export * from "../NavigationSuite";'));
    assert.ok(layoutExports.includes('export * from "./AppBar";'));
});

test("expressive actions and navigation tokens are connected to the public theme generator", () => {
    assert.match(themeCssTokens, /actions: actionsCssTokens/);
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

test("NavigationSuite uses CSS adaptive breakpoints without client-side viewport reads", () => {
    const source = read("src/NavigationSuite/NavigationSuite.tsx");
    assert.doesNotMatch(source, /useEffect|window\.|matchMedia/);
    assert.match(source, /compact: ReactNode/);
    assert.match(source, /data-has-extra-large/);
    for (const breakpoint of ["600px", "840px", "1200px", "1600px"]) {
        assert.ok(navigationSuiteCss.includes(`min-width: ${breakpoint}`));
    }
});

test("navigation components expose label visibility, rail sizes, and FlexibleAppBar", () => {
    const navigation = read("src/Navigation/Navigation.tsx");
    const rail = read("src/Layout/NavigationRail/NavigationRail.tsx");
    const flexible = read("src/Layout/AppBar/FlexibleAppBar.tsx");
    assert.match(navigation, /labelVisibility\?: "always" \| "selected" \| "never"/);
    assert.match(navigation, /data-label-visibility=\{labelVisibility\}/);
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
