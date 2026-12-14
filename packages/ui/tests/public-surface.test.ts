import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

test("variant styling uses one class-variance mechanism and one control scale", () => {
    for (const file of [
        "src/Chip/Chip.tsx",
        "src/Select/Select.tsx",
        "src/FloatingActionButton/FloatingActionButton.tsx",
        "src/Snackbar/Snackbar.tsx",
        "src/DataTable/DataTable.tsx",
        "src/ToggleButton/ToggleButton.tsx",
        "src/Toolbar/Toolbar.tsx",
        "src/SplitButton/SplitButton.tsx",
        "src/SearchBar/SearchBar.tsx",
        "src/Badge/Badge.tsx",
        "src/LoadingIndicator/LoadingIndicator.tsx",
        "src/Carousel/Carousel.tsx",
        "src/List/List.tsx",
    ]) {
        const source = read(file);
        assert.match(source, /cva\(/, `${file} must compose variants with cva`);
        assert.doesNotMatch(source, /data-variant=/, `${file} must not style variants with data-variant`);
        assert.doesNotMatch(source, /data-size=/, `${file} must not style sizes with data-size`);
    }

    const input = read("src/Input/Input.tsx");
    assert.match(input, /resolveControlSize/);
    assert.match(input, /boxSize\?:/);
    assert.match(input, /@deprecated Use `TextField`/);
    assert.match(read("src/variants/scale.ts"), /extraSmall", "small", "medium", "large", "extraLarge/);
    assert.match(read("src/Table/Table.tsx"), /@deprecated Use `DataTable`/);
});

test("the public entry covers links, images, and forms without Hr", () => {
    const root = read("src/index.ts");
    for (const name of ["Link", "Image", "Form"]) {
        assert.match(root, new RegExp(`export \\* from "\\./${name}"`));
        assert.doesNotMatch(read(`src/${name}/${name}.tsx`), /^\s*["']use client["']/);
    }
    assert.doesNotMatch(root, /export \* from "\.\/Hr\/Hr"/);
    assert.match(read("src/NavigationSuite/NavigationSuite.tsx"), /bar\?: ReactNode/);
    assert.match(read("src/NavigationSuite/NavigationSuite.tsx"), /drawer\?: ReactNode/);
});

test("chip remove keeps the icon opaque and paints the state layer behind it", () => {
    const css = read("src/FormControls.module.css");
    assert.match(css, /\.chipRemove::before \{[^}]*opacity:\s*0;/);
    assert.match(css, /\.chipRemove:hover:not\(:disabled\)::before \{[^}]*opacity:/);
    assert.match(css, /\.chipRemove > span/);
    assert.doesNotMatch(css, /\.chipRemove:hover:not\(:disabled\)\s*\{[^}]*opacity/);
    assert.match(read("package.json"), /public-surface\.test\.ts/);
});
