import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { buttonVariantTokens } from "../src/Theme/component/Button/tokens";

const read = (path: string) => readFileSync(path, "utf8");

const buttonSource = read("src/Button/Button.tsx");
const buttonCss = read("src/Button/Button.module.css");
const cardSource = read("src/Card/Card.tsx");
const cardInteractive = read("src/Card/CardInteractive.tsx");
const cardCss = read("src/Card/Card.module.css");
const buttonGroupSource = read("src/ButtonGroup/ButtonGroup.tsx");
const buttonGroupCss = read("src/ButtonGroup/ButtonGroup.module.css");
const packageIndex = read("src/client.ts");

 test("Button exposes the five Material variants, five sizes, and icon-only composition", () => {
    for (const value of ["filled", "filledTonal", "tonal", "elevated", "outlined", "text"]) {
        assert.ok(buttonSource.includes(`${value}: styles.`));
    }
    for (const value of ["extraSmall", "small", "medium", "large", "extraLarge"]) {
        assert.ok(buttonSource.includes(`${value}: styles.`));
    }
    assert.match(buttonSource, /const IconButton = forwardRef/);
    assert.match(buttonSource, /"aria-label": string/);
    assert.match(buttonCss, /\.iconOnly\s*\{/);
});

test("Button color roles, disabled opacity, and elevation follow the Material spec", () => {
    for (const variant of ["filled", "filledTonal", "elevated"] as const) {
        assert.equal(buttonVariantTokens[variant].disabledContainerOpacity, 0.12);
        assert.equal(buttonVariantTokens[variant].disabledContentColor, "var(--md-sys-color-on-surface)");
    }
    assert.equal(buttonVariantTokens.filled.elevation.hover, "level0");
    assert.equal(buttonVariantTokens.filledTonal.elevation.hover, "level0");
    assert.equal(buttonVariantTokens.elevated.elevation.hover, "level2");
    assert.equal(buttonVariantTokens.outlined.contentColor, "var(--md-sys-color-primary)");
    assert.equal(buttonVariantTokens.outlined.outlineColor, "var(--md-sys-color-outline)");
    assert.equal(buttonVariantTokens.outlined.disabledOutlineColor, "var(--md-sys-color-on-surface)");
    assert.equal(buttonVariantTokens.outlined.disabledOutlineOpacity, 0.12);
    assert.equal(buttonVariantTokens.text.contentColor, "var(--md-sys-color-primary)");
    assert.equal(buttonVariantTokens.text.disabledContentColor, "var(--md-sys-color-on-surface)");
    assert.match(buttonCss, /--yakad-motion-spring-spatial-duration/);
    assert.match(buttonCss, /--yakad-motion-spring-spatial-easing/);
});

test("Button styles include hover, focus, pressed, disabled, and reduced-motion states", () => {
    assert.match(buttonCss, /\.root:hover:not\(:disabled\)/);
    assert.match(buttonCss, /\.root:focus-visible/);
    assert.match(buttonCss, /\.root:active:not\(:disabled\)/);
    assert.match(buttonCss, /\.root:disabled/);
    assert.match(buttonCss, /prefers-reduced-motion:\s*reduce/);
    assert.match(buttonCss, /--md-comp-button-state-layer-hover/);
    assert.match(buttonCss, /--md-comp-button-state-layer-focus/);
    assert.match(buttonCss, /--md-comp-button-state-layer-pressed/);
});

test("Card supports responsive content padding and keyboard interaction", () => {
    assert.match(cardSource, /padding\?: ResponsiveValue<LayoutSpacingValue>/);
    assert.match(cardSource, /createResponsiveStyleVariables/);
    assert.doesNotMatch(cardSource, /^\s*["']use client["']/);
    assert.match(cardInteractive, /^"use client";/);
    assert.match(cardInteractive, /event\.currentTarget\.click\(\)/);
    assert.match(cardSource, /role=\{role \?\? \(interactive \? "button"/);
    assert.match(cardCss, /--yakad-card-content-padding-compact/);
    assert.match(cardCss, /@container yakad-window style\(--yakad-window-extra-large: 1\)/);
});

test("Card exposes composable header, title, description, content, and actions", () => {
    for (const component of ["CardHeader", "CardTitle", "CardDescription", "CardContent", "CardActions"]) {
        assert.match(cardSource, new RegExp(`const ${component} = forwardRef`));
        assert.ok(packageIndex.includes('export { Card } from "./Card/CardInteractive";'));
        assert.ok(packageIndex.includes(component));
    }
    assert.match(cardCss, /\.header\s*\{/);
    assert.match(cardCss, /\.title\s*\{/);
    assert.match(cardCss, /\.description\s*\{/);
    assert.match(cardCss, /\.actions\s*\{/);
});

test("ButtonGroup uses package CSS modules rather than consumer Tailwind utilities", () => {
    assert.match(buttonGroupSource, /from "\.\/ButtonGroup\.module\.css"/);
    assert.doesNotMatch(buttonGroupSource, /\b(?:flex|w-fit|bg-muted|rounded-md|shadow-xs)\b/);
    assert.match(buttonGroupCss, /\.horizontal\s*\{/);
    assert.match(buttonGroupCss, /\.vertical\s*\{/);
    assert.match(buttonGroupCss, /:focus-visible/);
    assert.match(packageIndex, /export \* from "\.\/ButtonGroup\/ButtonGroup"/);
});
