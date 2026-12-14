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
    assert.deepEqual(manifest.exports?.["./client"], {
        types: "./dist/client.d.ts",
        default: "./dist/client.js",
    });
    assert.equal(manifest.exports?.["./styles.css"], "./styles.css");

    const entry = read("src/index.ts");
    const client = read("src/client.ts");
    for (const family of [
        "./Badge", "./ProgressIndicator", "./LoadingIndicator",
        "./List", "./Typography", "./Layout", "./Document",
    ]) {
        assert.ok(entry.includes(`from "${family}"`), `missing server export ${family}`);
    }
    for (const family of [
        "./Snackbar", "./DataTable", "./Dialog", "./FormField", "./ToggleButton",
        "./Carousel", "./Theme/ThemeProvider",
    ]) {
        assert.ok(client.includes(`from "${family}"`), `missing client export ${family}`);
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
    assert.match(manifest.scripts?.["test:tokens"] ?? "", /tests\/package-boundaries\.test\.ts/);
    assert.match(manifest.scripts?.["test:tokens"] ?? "", /tests\/rtl-controls\.test\.tsx/);
});

test("build generates the public stylesheet referenced by package exports", () => {
    const generator = read("src/Theme/generator.ts");
    const colorGenerator = read("src/Theme/color/generator.ts");
    const paths = read("src/Theme/css/paths.ts");

    assert.match(paths, /src\/Theme\/css/);
    assert.match(generator, /generatedThemePath\("theme\.css"\)/);
    assert.match(colorGenerator, /generatedThemePath\("colors\.css"\)/);
    assert.doesNotMatch(generator, /dist\/theme\//);
    assert.doesNotMatch(colorGenerator, /dist\/theme\//);
    assert.doesNotMatch(generator, /styles\.css/);

    const stylesheetIndex = read("src/Theme/css/index.css");
    for (const importedFile of [
        "./colors.css",
        "./theme.css",
        "./light.css",
        "./dark.css",
        "./base.css",
    ]) {
        assert.ok(
            stylesheetIndex.includes(importedFile),
            `missing stylesheet import ${importedFile}`,
        );
    }
    assert.equal(read("styles.css"), '@import "./dist/Theme/css/index.css";\n');
    assert.ok(existsSync("src/Theme/css/index.css"));
    assert.ok(existsSync("src/Theme/css/base.css"));
    assert.ok(existsSync("src/Theme/css/light.css"));
    assert.ok(existsSync("src/Theme/css/dark.css"));
});
