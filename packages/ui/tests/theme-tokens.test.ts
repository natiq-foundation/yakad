import { strict as assert } from "node:assert";
import { test } from "node:test";
import { assertStylesheetsMatchTheme, createThemeVariables } from "../src/Theme/generator";

const variables = createThemeVariables();

test("generated non-color token references exist", () => {
    const missing: string[] = [];
    for (const [name, value] of Object.entries(variables)) {
        if (typeof value !== "string") continue;
        for (const [, ref] of value.matchAll(/var\(\s*(--[\w-]+)/g)) {
            // Color variables are produced by the separate color generator.
            if (ref.startsWith("--md-sys-color-")) continue;
            if (!(ref in variables)) missing.push(`${name} -> ${ref}`);
        }
    }
    assert.deepEqual(missing, []);
});

test("button state layer aliases point to the system state tokens", () => {
    for (const state of ["hover", "focus", "pressed"]) {
        const name = `--md-sys-state-${state}-state-layer-opacity`;
        assert.equal(variables[`--md-comp-button-state-layer-${state}`], `var(${name})`);
        assert.equal(typeof variables[name], "number");
    }
});

test("type scale font variable is a shorthand and family stays separate", () => {
    assert.equal(
        variables["--md-sys-typescale-label-large-family"],
        "var(--md-ref-typeface-plain)",
    );
    assert.equal(
        variables["--md-sys-typescale-label-large-font"],
        "500 0.875rem/1.25rem var(--md-ref-typeface-plain)",
    );
    assert.equal(
        variables["--md-sys-typescale-emphasized-label-large-font"],
        "700 0.875rem/1.25rem var(--md-ref-typeface-plain)",
    );
});

test("generated values do not embed baseline hex fallbacks", () => {
    const embedded = Object.entries(variables).filter(([, value]) =>
        typeof value === "string" && /,\s*#[0-9a-fA-F]{3,8}/.test(value));
    assert.deepEqual(embedded, []);
});

test("component styles only reference custom properties the generator emits", () => {
    assert.doesNotThrow(() => assertStylesheetsMatchTheme());
});

test("component focus outlines convert unitless tokens into CSS lengths", () => {
    for (const prefix of ["--md-comp-elevated-card-focus-indicator", "--md-comp-filled-card-focus-indicator", "--md-comp-outlined-card-focus-indicator", "--md-comp-checkbox-focus-indicator"]) {
        assert.equal(variables[`${prefix}-thickness`], "calc(var(--md-sys-state-focus-indicator-thickness) * 1px)");
        assert.equal(variables[`${prefix}-offset`], "calc(var(--md-sys-state-focus-indicator-outer-offset) * 1px)");
    }
});
