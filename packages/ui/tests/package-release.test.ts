import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const read = (path: string) => readFileSync(path, "utf8");
const manifest = JSON.parse(read("package.json")) as {
    name: string;
    main?: string;
    types?: string;
    style?: string;
    files?: string[];
    exports?: Record<string, unknown>;
    scripts?: Record<string, string>;
};

test("package metadata exposes the supported entry points", () => {
    assert.equal(manifest.name, "@yakad/ui");
    assert.equal(manifest.main, "dist/index.js");
    assert.equal(manifest.types, "dist/index.d.ts");
    assert.equal(manifest.style, "styles.css");
    assert.deepEqual(manifest.exports?.["."], {
        types: "./dist/index.d.ts",
        default: "./dist/index.js",
    });
    assert.equal(manifest.exports?.["./styles.css"], "./styles.css");

    const entry = read("src/index.ts");
    for (const family of [
        "./Snackbar", "./Badge", "./ProgressIndicator", "./LoadingIndicator",
        "./List", "./DataTable", "./Dialog", "./FormField", "./ToggleButton",
        "./Carousel", "./Typography", "./Layout",
    ]) {
        assert.ok(entry.includes(`from "${family}"`), `missing public export ${family}`);
    }
});

test("npm package allowlist includes runtime, stylesheet, docs and license", () => {
    for (const entry of ["dist", "styles.css", "README.md", "LICENSE", "docs"]) {
        assert.ok(manifest.files?.includes(entry), `package files must include ${entry}`);
    }
});

test("quality and release scripts execute the release checks", () => {
    assert.match(manifest.scripts?.check ?? "", /typecheck/);
    assert.match(manifest.scripts?.check ?? "", /lint/);
    assert.match(manifest.scripts?.check ?? "", /test/);
    assert.match(manifest.scripts?.check ?? "", /build/);
    assert.match(manifest.scripts?.["pack:check"] ?? "", /npm pack --dry-run/);
    assert.match(manifest.scripts?.["prepublishOnly"] ?? "", /check/);
    assert.match(manifest.scripts?.["test:tokens"] ?? "", /tests\/package-release\.test\.ts/);
    assert.match(manifest.scripts?.["test:tokens"] ?? "", /tests\/package-ssr\.test\.tsx/);
});

test("build generates the public stylesheet referenced by package exports", () => {
    const generator = read("src/Theme/generator.ts");
    assert.match(generator, /styles\.css/);
    assert.ok(generator.includes('@import "./dist/Theme/css/index.css";'));

    const stylesheetIndex = read("src/Theme/css/index.css");
    for (const importedFile of [
        "../../theme/color/colors.css",
        "../../theme/theme.css",
        "./light.css",
        "./dark.css",
        "./base.css",
    ]) {
        assert.ok(
            stylesheetIndex.includes(importedFile),
            `missing stylesheet import ${importedFile}`,
        );
    }
    assert.ok(existsSync("src/Theme/css/index.css"));
    assert.ok(existsSync("src/Theme/css/base.css"));
    assert.ok(existsSync("src/Theme/css/light.css"));
    assert.ok(existsSync("src/Theme/css/dark.css"));
});
