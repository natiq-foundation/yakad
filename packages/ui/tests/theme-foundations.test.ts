import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createThemeVariables } from "../src/Theme/generator";
import {
    typographyTokens,
    emphasizedTypographyTokens,
} from "../src/Theme/typography/tokens";
import { motionDurationTokens, motionEasingTokens } from "../src/Theme/motion/tokens";
import { layoutTokens } from "../src/Theme/layout/tokens";
import { spacingTokens } from "../src/Types/spacing";
import { elevationSurfaceRoles, elevationTokens } from "../src/Theme/elevation/tokens";
import { shapeTokens } from "../src/Theme/shape/tokens";
import { stateTokens } from "../src/Theme/state/tokens";
import {
    getWindowHeightSizeClass,
    getWindowWidthSizeClass,
    windowSizeClassBreakpoints,
} from "../src/Theme/layout/window-size-class";

const variables = createThemeVariables();
const roles = ["display", "headline", "title", "body", "label"] as const;
const sizes = ["large", "medium", "small"] as const;

test("baseline and emphasized typography expose all 30 styles", () => {
    for (const role of roles) {
        for (const size of sizes) {
            const baseline = typographyTokens[role][size];
            const emphasized = emphasizedTypographyTokens[role][size];
            assert.equal(emphasized.fontSize, baseline.fontSize);
            assert.equal(emphasized.lineHeight, baseline.lineHeight);
            assert.equal(emphasized.fontFamily, baseline.fontFamily);
            assert.ok(emphasized.fontWeight > baseline.fontWeight);
            for (const axis of ["font", "size", "line-height", "weight", "tracking"]) {
                assert.ok(`--md-sys-typescale-emphasized-${role}-${size}-${axis}` in variables);
            }
        }
    }
});

test("typefaces are the shipped Roboto Flex variable stacks", () => {
    assert.equal(variables["--md-ref-typeface-brand"], '"Roboto Flex", "Noto Sans Arabic", sans-serif');
    assert.equal(variables["--md-ref-typeface-plain"], '"Roboto Flex Text", "Noto Sans Arabic", sans-serif');
    assert.notEqual(variables["--md-ref-typeface-brand"], variables["--md-ref-typeface-plain"]);
    const fonts = readFileSync("src/Theme/css/fonts.css", "utf8");
    assert.match(fonts, /font-family:\s*"Noto Sans Arabic"/);
    assert.match(fonts, /noto-sans-arabic\.woff2/);
    assert.match(fonts, /U\+0600-06FF/);
});

test("emphasized styles publish the Material variable width and grade", () => {
    for (const role of roles) {
        for (const size of sizes) {
            const emphasized = emphasizedTypographyTokens[role][size];
            assert.equal(emphasized.fontWidth, 100);
            assert.equal(emphasized.fontGrade, 0);
            assert.equal(
                variables[`--md-sys-typescale-emphasized-${role}-${size}-variation`],
                '"wdth" 100, "GRAD" 0',
            );
        }
    }
});

test("emphasized typography weights follow the expressive role hierarchy", () => {
    for (const size of sizes) {
        assert.equal(emphasizedTypographyTokens.display[size].fontWeight, 500);
        assert.equal(emphasizedTypographyTokens.headline[size].fontWeight, 500);
        assert.equal(emphasizedTypographyTokens.body[size].fontWeight, 500);
        assert.equal(emphasizedTypographyTokens.title[size].fontWeight, size === "large" ? 500 : 700);
        assert.equal(emphasizedTypographyTokens.label[size].fontWeight, 700);
    }
});

test("motion CSS duration tokens are valid and emitted", () => {
    assert.equal(Object.keys(motionDurationTokens).length, 16);
    for (const [name, value] of Object.entries(motionDurationTokens)) {
        assert.match(value, /^\d+ms$/);
        assert.equal(variables[`--md-sys-motion-duration-${name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)}`], value);
    }
});

test("motion easing tokens are valid CSS timing functions and emitted", () => {
    for (const [name, value] of Object.entries(motionEasingTokens)) {
        assert.match(value, /^(?:linear|linear\([^)]+\)|cubic-bezier\([^)]+\))$/);
        const kebabName = name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);
        assert.equal(variables[`--md-sys-motion-easing-${kebabName}`], value);
    }
    assert.notEqual(motionEasingTokens.emphasized, motionEasingTokens.standard);
    assert.match(motionEasingTokens.emphasized, /^linear\(/);
});

test("spacing extension preserves existing values and exposes CSS variables", () => {
    assert.equal(layoutTokens.spacing.large, "1rem");
    assert.equal(layoutTokens.spacing.page, "4rem");
    for (const variable of Object.values(spacingTokens)) {
        const match = variable.match(/^var\((--[\w-]+)\)$/);
        assert.ok(match);
        assert.ok(match?.[1] in variables);
    }
});

test("shape scale preserves the existing Material corner values", () => {
    assert.deepEqual(shapeTokens, {
        none: "0rem",
        extraSmall: "0.25rem",
        small: "0.5rem",
        medium: "0.75rem",
        large: "1rem",
        largeIncreased: "1.25rem",
        extraLarge: "1.75rem",
        extraLargeIncreased: "2rem",
        extraExtraLarge: "3rem",
        full: "9999px",
    });
});

test("elevation levels preserve their dp values", () => {
    assert.deepEqual(
        Object.values(elevationTokens).map((token) => token.value),
        [0, 1, 3, 6, 8, 12],
    );
});

test("state-layer opacities preserve their existing values", () => {
    assert.equal(stateTokens.hover.stateLayerOpacity, 0.08);
    assert.equal(stateTokens.focus.stateLayerOpacity, 0.1);
    assert.equal(stateTokens.pressed.stateLayerOpacity, 0.1);
    assert.equal(stateTokens.dragged.stateLayerOpacity, 0.16);
});

test("component styles reference only generated motion tokens", () => {
    const files = [
        "src/Button/Button.module.css",
        "src/Text/TextField.module.css",
        "src/Radio/Radio.module.css",
        "src/Navigation/NavigationBar.module.css",
        "src/Layout/Footer/Footer.module.css",
    ];

    for (const file of files) {
        const css = readFileSync(file, "utf8");
        for (const [, token] of css.matchAll(/var\((--md-sys-motion-[\w-]+)/g)) {
            assert.ok(token in variables, `${file} references missing ${token}`);
        }
    }
});

test("elevation surface aliases reference existing semantic color roles", () => {
    for (const [level, role] of Object.entries(elevationSurfaceRoles)) {
        assert.equal(
            variables[`--yakad-elevation-${level}-surface`],
            `var(--md-sys-color-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)})`,
        );
    }
});

test("window width classes use Material adaptive breakpoints at exact boundaries", () => {
    assert.equal(getWindowWidthSizeClass(599), "compact");
    assert.equal(getWindowWidthSizeClass(600), "medium");
    assert.equal(getWindowWidthSizeClass(839), "medium");
    assert.equal(getWindowWidthSizeClass(840), "expanded");
    assert.equal(getWindowWidthSizeClass(1199), "expanded");
    assert.equal(getWindowWidthSizeClass(1200), "large");
    assert.equal(getWindowWidthSizeClass(1599), "large");
    assert.equal(getWindowWidthSizeClass(1600), "extraLarge");
    assert.equal(windowSizeClassBreakpoints.width.medium, 600);
});

test("window height classes use independent adaptive breakpoints", () => {
    assert.equal(getWindowHeightSizeClass(479), "compact");
    assert.equal(getWindowHeightSizeClass(480), "medium");
    assert.equal(getWindowHeightSizeClass(899), "medium");
    assert.equal(getWindowHeightSizeClass(900), "expanded");
});

test("window size helpers reject invalid dimensions", () => {
    assert.throws(() => getWindowWidthSizeClass(-1), RangeError);
    assert.throws(() => getWindowWidthSizeClass(Number.NaN), RangeError);
    assert.throws(() => getWindowHeightSizeClass(Number.POSITIVE_INFINITY), RangeError);
});

test("global styles honor reduced-motion preferences", () => {
    const css = readFileSync("src/Theme/css/base.css", "utf8");
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
    assert.match(css, /transition-duration:\s*0\.01ms\s*!important/);
    assert.match(css, /animation-duration:\s*0\.01ms\s*!important/);
});
