import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { feedbackTokens } from "../src/Theme/component/Feedback/tokens";
import { flattenTokens } from "../src/Theme/utils/css";

const read = (path: string) => readFileSync(path, "utf8");
const serverExports = read("src/index.ts");
const clientExports = read("src/client.ts");
const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
const snackbar = read("src/Snackbar/Snackbar.tsx");
const snackbarCss = read("src/Snackbar/Snackbar.module.css");
const progress = read("src/ProgressIndicator/ProgressIndicator.tsx");
const progressCss = read("src/ProgressIndicator/ProgressIndicator.module.css");
const loadingCss = read("src/LoadingIndicator/LoadingIndicator.module.css");
const badgeCss = read("src/Badge/Badge.module.css");
const themeCssTokens = read("src/Theme/component/css-tokens.ts");
const themeGenerator = read("src/Theme/generator.ts");

test("feedback components expose package entry points and root exports", () => {
    for (const [name, entry] of [
        ["Snackbar", "src/Snackbar/index.ts"],
        ["Badge", "src/Badge/index.ts"],
        ["ProgressIndicator", "src/ProgressIndicator/index.ts"],
        ["LoadingIndicator", "src/LoadingIndicator/index.ts"],
    ]) {
        assert.ok(existsSync(entry), `${name} entry point must exist`);
        const surface = name === "Snackbar" ? clientExports : serverExports;
        assert.ok(surface.includes(`export * from "./${name}";`), `${name} must be exported`);
    }
});

test("Snackbar provider is client-bound and exposes queue, dismiss, and action behavior", () => {
    assert.match(snackbar, /^"use client";/);
    assert.match(snackbar, /useId\(/);
    assert.match(snackbar, /useRef\(0\)/);
    assert.doesNotMatch(snackbar, /snackbarSequence/);
    assert.match(snackbar, /enqueueSnackbar/);
    assert.match(snackbar, /dismissSnackbar/);
    assert.match(snackbar, /clearSnackbars/);
    assert.match(snackbar, /maxVisible = 1/);
    assert.match(snackbar, /SnackbarGlyph/);
    assert.doesNotMatch(snackbarCss, /data-variant="success"/);
    assert.doesNotMatch(snackbarCss, /font-weight:\s*600/);
    assert.match(snackbarCss, /--md-sys-typescale-label-large-font/);
    assert.match(snackbar, /onAction/);
    assert.match(snackbar, /onMouseEnter/);
    assert.match(snackbarCss, /prefers-reduced-motion/);
});

test("Badge supports dot, numeric, max, zero, tone, and overlap states", () => {
    const source = read("src/Badge/Badge.tsx");
    for (const prop of ["max", "dot", "invisible", "showZero", "overlap", "tone"]) {
        assert.match(source, new RegExp(`${prop}`));
    }
    assert.match(source, /cva\(/);
    assert.match(badgeCss, /\.small/);
    assert.match(badgeCss, /\.primary/);
});

test("progress indicators expose determinate and indeterminate accessible states", () => {
    assert.match(progress, /role="progressbar"/);
    assert.match(progress, /aria-valuenow/);
    assert.match(progress, /data-indeterminate/);
    assert.match(progress, /safeMax/);
    assert.match(progressCss, /linear-indeterminate/);
    assert.match(progressCss, /circular-indeterminate/);
    assert.match(progressCss, /wavy-indeterminate/);
    assert.match(progressCss, /prefers-reduced-motion/);
});

test("loading indicator has status semantics and reduced-motion support", () => {
    const source = read("src/LoadingIndicator/LoadingIndicator.tsx");
    assert.match(source, /role="status"/);
    assert.match(source, /aria-label/);
    assert.match(source, /contained/);
    assert.match(source, /uncontained/);
    assert.match(loadingCss, /yakad-loading-morph/);
    assert.doesNotMatch(loadingCss, /yakad-spinner/);
    assert.match(loadingCss, /prefers-reduced-motion/);
});

test("feedback component tokens are connected to generated theme variables", () => {
    assert.match(themeCssTokens, /feedback: publishComponentTokens\(feedbackCssTokens\)/);
    assert.match(themeGenerator, /themeTokens\.component\.feedback/);
    const variables = flattenTokens(feedbackTokens, "--md-comp-feedback");
    assert.ok(Object.keys(variables).length >= 20);
    for (const token of [
        "--md-comp-feedback-snackbar-container-color",
        "--md-comp-feedback-badge-color",
        "--md-comp-feedback-progress-active-color",
        "--md-comp-feedback-loading-indicator-color",
    ]) {
        assert.ok(
            [snackbarCss, badgeCss, progressCss, loadingCss].some((css) => css.includes(token)),
            `feedback styles must consume ${token}`,
        );
    }
});

test("feedback test suite is included in the package test command", () => {
    assert.match(packageJson.scripts["test:tokens"], /feedback-system\.test\.ts/);
});
