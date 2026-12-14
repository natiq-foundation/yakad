import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import {
    createResponsiveStyleVariables,
    normalizeGridCount,
    resolveLayoutCssValue,
} from "../src/Layout/responsive";
import { getWindowWidthSizeClass } from "../src/Theme/layout/window-size-class";
import { createThemeVariables } from "../src/Theme/generator";
import { createWindowClassCss } from "../src/Theme/layout/window-media";
import { layoutTokens } from "../src/Theme/layout/tokens";

const source = (path: string) => readFileSync(path, "utf8");

test("layout responsive values emit the five adaptive width classes", () => {
    const style = createResponsiveStyleVariables(
        { compact: "small", medium: "medium", expanded: "large", large: "2rem", extraLarge: "3rem" },
        "--yakad-test-gap",
        resolveLayoutCssValue,
    ) as unknown as Record<string, string>;

    assert.equal(style["--yakad-test-gap-compact"], "var(--yakad-spacing-small)");
    assert.equal(style["--yakad-test-gap-medium"], "var(--yakad-spacing-medium)");
    assert.equal(style["--yakad-test-gap-expanded"], "var(--yakad-spacing-large)");
    assert.equal(style["--yakad-test-gap-large"], "2rem");
    assert.equal(style["--yakad-test-gap-extra-large"], "3rem");
});

test("layout CSS values resolve spacing aliases and numeric lengths", () => {
    assert.equal(resolveLayoutCssValue("large"), "var(--yakad-spacing-large)");
    assert.equal(resolveLayoutCssValue(0), "0");
    assert.equal(resolveLayoutCssValue(12), "12px");
    assert.equal(resolveLayoutCssValue("min(100%, 72rem)"), "min(100%, 72rem)");
});

test("grid column counts reject invalid values and cap excessive counts", () => {
    assert.equal(normalizeGridCount(4), 4);
    assert.equal(normalizeGridCount(12.9), 12);
    assert.equal(normalizeGridCount(30), 24);
    assert.throws(() => normalizeGridCount(0), RangeError);
    assert.throws(() => normalizeGridCount(Number.NaN), RangeError);
});

test("container supports logical and responsive sizing at all window classes", () => {
    const css = source("src/Layout/Container/Container.module.css");
    assert.match(css, /padding-inline/);
    assert.match(css, /padding-block/);
    for (const flag of ["medium", "expanded", "large", "extra-large"]) {
        assert.ok(css.includes(`--yakad-window-${flag}`), `container misses ${flag}`);
    }
    assert.match(css, /container-max-width-extra-large/);
});

test("flex layout supports responsive gaps and inline composition", () => {
    const tsx = source("src/Layout/Flex/Flex.tsx");
    const css = source("src/Layout/Flex/Flex.module.css");
    assert.match(tsx, /rowGap\?/);
    assert.match(tsx, /columnGap\?/);
    assert.match(tsx, /inline\?/);
    assert.match(tsx, /grow\?/);
    assert.match(css, /display: inline-flex/);
    assert.match(css, /yakad-flex-gap-extra-large/);
});

test("grid supports five responsive column classes and item spans", () => {
    const tsx = source("src/Layout/Grid/Grid.tsx");
    const css = source("src/Layout/Grid/Grid.module.css");
    for (const size of ["compact", "medium", "expanded", "large", "extraLarge"]) {
        assert.ok(tsx.includes(`${size}:`), `missing ${size} span class`);
        assert.ok(css.includes(`yakad-grid-columns-${size === "extraLarge" ? "extra-large" : size}`), `missing ${size} columns CSS`);
    }
    assert.match(tsx, /minColumnWidth\?/);
    assert.match(css, /auto-fit/);
});

test("main supports responsive gap values without changing its semantic element", () => {
    const tsx = source("src/Layout/Main/Main.tsx");
    const css = source("src/Layout/Main/Main.module.css");
    assert.match(tsx, /<main/);
    assert.match(tsx, /createResponsiveStyleVariables/);
    assert.match(css, /yakad-main-gap-extra-large/);
});

test("layout CSS breakpoints match the window-size class contract", () => {
    const cssFiles = [
        "src/Layout/Container/Container.module.css",
        "src/Layout/Flex/Flex.module.css",
        "src/Layout/Grid/Grid.module.css",
        "src/Layout/Main/Main.module.css",
        "src/Layout/Footer/Footer.module.css",
    ];
    const windowCss = createWindowClassCss();
    const expected = [
        [layoutTokens.breakpoint.compact, "medium"],
        [layoutTokens.breakpoint.medium, "expanded"],
        [layoutTokens.breakpoint.expanded, "large"],
        [layoutTokens.breakpoint.large, "extra-large"],
    ] as const;

    for (const [width, flag] of expected) {
        assert.ok(windowCss.includes(`min-width: ${width}`), `window sheet misses ${width}`);
        assert.ok(windowCss.includes(`--yakad-window-${flag}`), `window sheet misses ${flag}`);
    }

    for (const file of cssFiles) {
        const css = source(file);
        assert.ok(css.includes("@container yakad-window"), `${file} must use the generated window sheet`);
        assert.equal(css.includes("min-width: 600px"), false, `${file} hardcodes a window width`);
    }

    assert.equal(getWindowWidthSizeClass(1600), "extraLarge");
});


test("layout grid and container defaults are generated as public theme variables", () => {
    const variables = createThemeVariables();
    assert.equal(layoutTokens.grid.columns.compact, 4);
    assert.equal(layoutTokens.grid.columns.medium, 8);
    assert.equal(layoutTokens.grid.columns.expanded, 12);
    assert.equal(variables["--yakad-layout-grid-columns-extra-large"], 12);
    assert.equal(variables["--yakad-layout-container-padding-inline-compact"], "1rem");
});


test("footer supports responsive padding, content width, and spacing", () => {
    const tsx = source("src/Layout/Footer/Footer.tsx");
    const css = source("src/Layout/Footer/Footer.module.css");
    assert.match(tsx, /paddingInline\?/);
    assert.match(tsx, /paddingBlock\?/);
    assert.match(tsx, /createResponsiveStyleVariables/);
    assert.match(css, /padding-inline/);
    assert.match(css, /footer-content-max-width-extra-large/);
    assert.match(css, /footer-content-gap-extra-large/);
});


test("Box exposes token-backed responsive spacing and sizing", () => {
    const tsx = source("src/Layout/Box/Box.tsx");
    const css = source("src/Layout/Box/Box.module.css");
    for (const prop of ["padding", "paddingInline", "paddingBlock", "margin", "marginInline", "marginBlock", "width", "height", "minWidth", "maxWidth"]) {
        assert.ok(tsx.includes(`${prop}?:`), `Box misses ${prop}`);
    }
    for (const flag of ["medium", "expanded", "large", "extra-large"]) {
        assert.ok(css.includes(`--yakad-window-${flag}`), `Box misses ${flag}`);
    }
    assert.match(css, /padding-inline/);
    assert.match(css, /margin-block/);
});

test("Center, Spacer, and AspectRatio provide reusable responsive layout primitives", () => {
    const center = source("src/Layout/Center/Center.tsx");
    const spacer = source("src/Layout/Spacer/Spacer.tsx");
    const aspectRatio = source("src/Layout/AspectRatio/AspectRatio.tsx");
    assert.match(center, /axis\?: CenterAxis/);
    assert.match(center, /createResponsiveStyleVariables/);
    assert.match(spacer, /axis\?: SpacerAxis/);
    assert.match(spacer, /grow\?: number/);
    assert.match(aspectRatio, /ResponsiveValue<number \| AspectRatioPreset>/);
    assert.match(aspectRatio, /createResponsiveStyleVariables/);
});

test("semantic layout components preserve landmarks and logical spacing", () => {
    const tsx = source("src/Layout/Semantic/Semantic.tsx");
    const css = source("src/Layout/Semantic/Semantic.module.css");
    for (const tag of ["section", "article", "header", "aside", "nav"]) {
        assert.ok(tsx.includes(`"${tag}"`), `missing semantic ${tag}`);
    }
    assert.match(css, /padding-inline/);
    assert.match(css, /padding-block/);
});
