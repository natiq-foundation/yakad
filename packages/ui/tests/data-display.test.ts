import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { filterData, sortData, paginateData } from "../src/DataTable/data-utils";
import { dataDisplayTokens } from "../src/Theme/component/DataDisplay/tokens";
import { flattenTokens } from "../src/Theme/utils/css";

const read = (path: string) => readFileSync(path, "utf8");
const serverExports = read("src/index.ts");
const clientExports = read("src/client.ts");
const packageJson = JSON.parse(read("package.json")) as { scripts: Record<string, string> };
const tableSource = read("src/DataTable/DataTable.tsx");
const tableCss = read("src/DataTable/DataTable.module.css");
const listSource = read("src/List/List.tsx");
const listCss = read("src/List/List.module.css");
const themeCssTokens = read("src/Theme/component/css-tokens.ts");
const themeGenerator = read("src/Theme/generator.ts");

interface Person { id: string; name: string; age: number; }

test("List and DataTable have public entry points and root exports", () => {
    for (const [name, entry] of [
        ["List", "src/List/index.ts"],
        ["DataTable", "src/DataTable/index.ts"],
    ]) {
        assert.ok(existsSync(entry), `${name} entry point must exist`);
        const surface = name === "DataTable" ? clientExports : serverExports;
        assert.ok(surface.includes(`export * from "./${name}";`), `${name} must be exported`);
    }
});

test("List uses semantic list items and supports interactive, selected, and density states", () => {
    assert.match(listSource, /<Element/);
    assert.match(listSource, /<li/);
    assert.match(listSource, /href/);
    assert.match(listSource, /onClick/);
    assert.match(listSource, /selected/);
    assert.match(listSource, /cva\(/);
    assert.match(listCss, /\.compact/);
    assert.match(listCss, /--yakad-density-unit/);
    assert.match(listSource, /data-yakad-state/);
    assert.match(read("src/Theme/css/base.css"), /\[data-yakad-state\]:focus-visible/);
});

test("DataTable declares a client boundary and supports controlled server-side modes", () => {
    assert.match(tableSource, /^"use client";/);
    assert.match(tableSource, /manualSorting/);
    assert.match(tableSource, /manualFiltering/);
    assert.match(tableSource, /globalFilter/);
    assert.match(tableSource, /manualPagination/);
    assert.match(tableSource, /columnVisibility/);
    assert.match(tableSource, /enableColumnVisibility/);
    assert.match(tableSource, /onSortingChange/);
    assert.match(tableSource, /onPaginationChange/);
    assert.match(tableSource, /onRowSelectionChange/);
    assert.match(tableSource, /aria-sort/);
    assert.match(tableSource, /aria-label/);
});

test("DataTable sorting is stable and handles ascending and descending values", () => {
    const rows: Person[] = [
        { id: "a", name: "Beta", age: 30 },
        { id: "b", name: "Alpha", age: 20 },
        { id: "c", name: "Alpha", age: 25 },
    ];
    const column = { id: "name", header: "Name", sortValue: (row: Person) => row.name };
    assert.deepEqual(sortData(rows, column.sortValue, "asc").map((row) => row.id), ["b", "c", "a"]);
    assert.deepEqual(sortData(rows, column.sortValue, "desc").map((row) => row.id), ["a", "b", "c"]);
});


test("DataTable filtering is case-insensitive and supports multiple accessors", () => {
    const rows: Person[] = [
        { id: "a", name: "Beta", age: 30 },
        { id: "b", name: "Alpha", age: 20 },
        { id: "c", name: "Gamma", age: 25 },
    ];
    const result = filterData(rows, "ALP", [(row) => row.name, (row) => row.age]);
    assert.deepEqual(result.map((row) => row.id), ["b"]);
    assert.equal(filterData(rows, " ", [(row) => row.name]).length, 3);
});

test("DataTable pagination clamps invalid ranges and returns the requested page", () => {
    const rows = [0, 1, 2, 3, 4, 5];
    assert.deepEqual(paginateData(rows, 1, 2), [2, 3]);
    assert.deepEqual(paginateData(rows, -1, 2), [0, 1]);
    assert.deepEqual(paginateData(rows, 0, 0), [0]);
});

test("data display styles consume semantic tokens and responsive states", () => {
    assert.match(themeCssTokens, /dataDisplay: publishComponentTokens\(dataDisplayCssTokens\)/);
    assert.match(themeGenerator, /themeTokens\.component\.dataDisplay/);
    assert.match(tableCss, /prefers-reduced-motion|data-align/);
    assert.match(tableCss, /data-table-header-color/);
    assert.match(listCss, /data-display-list-content-color/);
    const variables = flattenTokens(dataDisplayTokens, "--md-comp-data-display");
    assert.ok(Object.keys(variables).length >= 18);
});

test("data display test suite is included in the package test command", () => {
    assert.match(packageJson.scripts["test:tokens"], /data-display\.test\.ts/);
});
