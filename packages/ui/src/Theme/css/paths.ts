import { resolve } from "node:path";

/**
 * Generated color and theme sheets are written beside the foundation CSS
 * (`src/Theme/css`) so every `@import` is a same-directory path. The package
 * build copies that directory to `dist/Theme/css` without a second casing.
 */
export function generatedThemePath(fileName: string): string {
    return resolve(process.cwd(), "src/Theme/css", fileName);
}
