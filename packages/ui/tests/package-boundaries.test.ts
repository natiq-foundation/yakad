import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { test } from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

function resolveModule(fromFile: string, specifier: string): string | null {
    if (!specifier.startsWith(".")) return null;
    const base = resolve(dirname(fromFile), specifier);
    const candidates = [
        `${base}.ts`,
        `${base}.tsx`,
        join(base, "index.ts"),
        join(base, "index.tsx"),
    ];
    return candidates.find((candidate) => existsSync(candidate)) ?? null;
}

function runtimeSpecifiers(source: string): string[] {
    const specifiers: string[] = [];
    const pattern = /(?:import|export)\s+(type\s+)?[\s\S]*?\sfrom\s+["']([^"']+)["']/g;
    for (const match of source.matchAll(pattern)) {
        if (match[1]) continue;
        specifiers.push(match[2]);
    }
    return specifiers;
}

function clientModulesReachableFrom(entry: string): string[] {
    const found: string[] = [];
    const pending = [entry];
    const seen = new Set<string>();

    while (pending.length > 0) {
        const file = pending.pop()!;
        if (seen.has(file)) continue;
        seen.add(file);
        const source = read(file);
        if (/^\s*["']use client["']/.test(source)) {
            found.push(file);
            continue;
        }
        for (const specifier of runtimeSpecifiers(source)) {
            const next = resolveModule(file, specifier);
            if (next) pending.push(next);
        }
    }

    return found;
}

test("server entries do not pull client modules", () => {
    for (const entry of ["src/index.ts", "src/Layout/index.ts", "src/Theme/index.ts"]) {
        const reached = clientModulesReachableFrom(entry);
        assert.deepEqual(reached, [], `${entry} reaches client modules: ${reached.join(", ")}`);
    }
});

test("the client entry is the interactive package surface", () => {
    const client = read("src/client.ts");
    assert.match(client, /^\s*["']use client["']/);
    assert.match(client, /ThemeProvider/);
    assert.match(client, /useTheme/);
    assert.doesNotMatch(read("src/index.ts"), /ThemeProvider/);
    assert.doesNotMatch(read("src/Theme/index.ts"), /ThemeProvider/);
});
