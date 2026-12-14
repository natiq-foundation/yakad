import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = (path: string) => readFileSync(path, "utf8");

const variants = [
    "display-large", "display-medium", "display-small",
    "headline-large", "headline-medium", "headline-small",
    "title-large", "title-medium", "title-small",
    "body-large", "body-medium", "body-small",
    "label-large", "label-medium", "label-small",
    "h1", "h2", "h3", "h4", "h5", "h6",
];

test("Typography exposes every Material 3 type role and semantic heading level", () => {
    const component = source("src/Typography/Typography.tsx");
    const index = source("src/Typography/index.ts");

    for (const variant of variants) {
        assert.ok(component.includes(`"${variant}"`), `missing Typography variant ${variant}`);
    }

    assert.match(component, /h1: \{ role: "headline", size: "large", element: "h1" \}/);
    assert.match(component, /h2: \{ role: "headline", size: "medium", element: "h2" \}/);
    assert.match(component, /h3: \{ role: "headline", size: "small", element: "h3" \}/);
    assert.match(component, /h4: \{ role: "title", size: "large", element: "h4" \}/);
    assert.match(component, /h5: \{ role: "title", size: "medium", element: "h5" \}/);
    assert.match(component, /h6: \{ role: "title", size: "small", element: "h6" \}/);
    assert.match(index, /export \{ Typography \}/);
});

test("Typography uses baseline and emphasized Material 3 tokens", () => {
    const component = source("src/Typography/Typography.tsx");
    const css = source("src/Typography/Typography.module.css");

    assert.match(component, /--md-sys-typescale-emphasized-/);
    assert.match(component, /--md-sys-typescale-\$\{role\}-\$\{size\}/);
    for (const role of ["primary", "secondary", "tertiary", "error", "on-surface-variant"]) {
        assert.ok(css.includes(`--md-sys-color-${role}`), `missing semantic text color ${role}`);
    }
});

test("Typography keeps its semantic element API constrained", () => {
    const component = source("src/Typography/Typography.tsx");
    assert.match(component, /export type TypographyElement/);
    assert.match(component, /arbitrary DOM element names are intentionally excluded/);
    assert.match(component, /as\?: TypographyElement/);
    assert.match(component, /as: TypographyElement/);
    assert.match(component, /requires an "as" element/);
    assert.match(component, /React\.DOMAttributes/);
    assert.match(component, /DOM event handlers/);
    assert.match(component, /variant = "body-medium"/);
    assert.match(component, /fontAxes\?: TypographyFontAxes/);
    assert.match(component, /createFontVariationSettings\(fontAxes\)/);
});
