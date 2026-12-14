import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

const GENERATED_PREFIXES = [
    "--md-comp-",
    "--md-sys-",
    "--md-ref-",
    "--yakad-spacing-",
    "--yakad-motion-",
    "--yakad-breakpoint-",
    "--yakad-density-",
    "--yakad-elevation-",
    "--yakad-layout-",
    "--yakad-typography-axis-",
    "--yakad-shape-morph-",
];

const GENERATED_STYLESHEETS = new Set(["colors.css", "theme.css", "window.css"]);

export interface StylesheetSource {
    path: string;
    css: string;
}

export function referencedCustomProperties(css: string): string[] {
    return [...css.matchAll(/var\(\s*(--[A-Za-z0-9-]+)/g)].map((match) => match[1]);
}

export function readPackageStylesheets(packageRoot: string): StylesheetSource[] {
    const sources: StylesheetSource[] = [];

    const visit = (directory: string) => {
        for (const entry of readdirSync(directory, { withFileTypes: true })) {
            const fullPath = join(directory, entry.name);
            if (entry.isDirectory()) {
                if (entry.name === "node_modules" || entry.name === "dist") continue;
                visit(fullPath);
                continue;
            }
            if (!entry.name.endsWith(".css") || GENERATED_STYLESHEETS.has(entry.name)) continue;
            sources.push({
                path: relative(packageRoot, fullPath),
                css: readFileSync(fullPath, "utf8"),
            });
        }
    };

    visit(join(packageRoot, "src"));
    return sources;
}

export function findUnemittedStyleReferences(
    stylesheets: readonly StylesheetSource[],
    emitted: ReadonlySet<string>,
): string[] {
    const missing: string[] = [];

    for (const stylesheet of stylesheets) {
        for (const name of referencedCustomProperties(stylesheet.css)) {
            if (!GENERATED_PREFIXES.some((prefix) => name.startsWith(prefix))) continue;
            if (!emitted.has(name)) missing.push(`${stylesheet.path}: ${name}`);
        }
    }

    return missing;
}
