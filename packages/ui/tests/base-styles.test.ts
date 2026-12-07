import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const source = (path: string) =>
    readFileSync(resolve(process.cwd(), path), "utf8");

test("base styles provide a low-specificity, logical-property foundation", () => {
    const css = source("src/Theme/css/base.css");
    assert.match(css, /:where\(body\)/);
    assert.match(css, /min-block-size/);
    assert.match(css, /prefers-reduced-motion/);
    assert.match(css, /forced-colors/);
    assert.match(css, /yakad-visually-hidden/);
    assert.match(css, /yakad-focus-ring/);
    assert.doesNotMatch(css, /\bfloat\s*:/);
    assert.doesNotMatch(css, /\bleft\s*:/);
    assert.doesNotMatch(css, /\bright\s*:/);
});

test("package stylesheet has one valid generated entry point", () => {
    const css = source("styles.css").trim();
    assert.equal(css, '@import "./dist/Theme/css/index.css";');
});

test("surface primitive uses semantic surface roles and elevation tokens", () => {
    const css = source("src/Primitives/Surface.module.css");
    for (const role of [
        "surface",
        "surface-container-lowest",
        "surface-container-low",
        "surface-container",
        "surface-container-high",
        "surface-container-highest",
    ]) {
        assert.ok(css.includes(`--md-sys-color-${role}`), `missing ${role}`);
    }
    for (let level = 0; level <= 5; level += 1) {
        assert.ok(css.includes(`--md-sys-elevation-level${level}`), `missing elevation ${level}`);
    }
});

test("public primitive exports are wired from package root", () => {
    const root = source("src/index.ts");
    assert.match(root, /export \* from "\.\/Primitives"/);
});
