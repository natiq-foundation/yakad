import { argbFromHex } from "@material/material-color-utilities";

/** Only opaque six-digit sRGB hex colors are accepted. */
export function normalizeSeedColor(value: string): string {
    if (typeof value !== "string" || !/^#?[0-9a-f]{6}(?![\s\S])/i.test(value)) {
        throw new TypeError("Expected an opaque six-digit hex color, e.g. #6750A4");
    }
    return `#${value.replace(/^#/, "").toLowerCase()}`;
}

export function hexToArgb(hex: string): number {
    return argbFromHex(normalizeSeedColor(hex));
}
