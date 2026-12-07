import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

const buttonSource = read("src/Button/Button.tsx");
const buttonCss = read("src/Button/Button.module.css");
const cardSource = read("src/Card/Card.tsx");
const cardCss = read("src/Card/Card.module.css");
const buttonGroupSource = read("src/ButtonGroup/ButtonGroup.tsx");
const buttonGroupCss = read("src/ButtonGroup/ButtonGroup.module.css");
const packageIndex = read("src/index.ts");

 test("Button exposes the five Material variants, five sizes, and icon-only composition", () => {
    for (const value of ["filled", "tonal", "elevated", "outlined", "text"]) {
        assert.ok(buttonSource.includes(`${value}: styles.`));
    }
    for (const value of ["extraSmall", "small", "medium", "large", "extraLarge"]) {
        assert.ok(buttonSource.includes(`${value}: styles.`));
    }
    assert.match(buttonSource, /const IconButton = forwardRef/);
    assert.match(buttonSource, /"aria-label": string/);
    assert.match(buttonCss, /\.iconOnly\s*\{/);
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
    assert.match(cardSource, /event\.currentTarget\.click\(\)/);
    assert.match(cardSource, /role=\{role \?\? \(interactive \? "button"/);
    assert.match(cardCss, /--yakad-card-content-padding-compact/);
    assert.match(cardCss, /@media \(min-width: 1600px\)/);
});

test("Card exposes composable header, title, description, content, and actions", () => {
    for (const component of ["CardHeader", "CardTitle", "CardDescription", "CardContent", "CardActions"]) {
        assert.match(cardSource, new RegExp(`const ${component} = forwardRef`));
        assert.ok(packageIndex.includes('export * from "./Card/Card";'));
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
