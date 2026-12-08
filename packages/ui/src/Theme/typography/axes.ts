/**
 * Common variable-font axis presets used by YAKAD's expressive typography.
 * These are opt-in hints; a font must expose the corresponding OpenType axis.
 */
export const typographyAxisTokens = {
    width: {
        condensed: 90,
        normal: 100,
        expanded: 110,
    },
    grade: {
        subtle: -25,
        regular: 0,
        emphasized: 25,
    },
    opticalSize: {
        body: 14,
        title: 24,
        display: 48,
    },
} as const;

export interface TypographyFontAxes {
    width?: number;
    grade?: number;
    opticalSize?: number;
}

/**
 * Build a CSS font-variation-settings value from supported optional axes.
 * Weight is intentionally controlled by the typography token's font-weight.
 */
export function createFontVariationSettings(
    axes?: TypographyFontAxes,
): string | undefined {
    if (!axes) return undefined;

    const values: Array<[string, number | undefined]> = [
        ["wdth", axes.width],
        ["GRAD", axes.grade],
        ["opsz", axes.opticalSize],
    ];

    const settings: string[] = [];

    for (const [axis, value] of values) {
        if (value === undefined) continue;
        if (!Number.isFinite(value)) {
            throw new RangeError(`Typography ${axis} axis must be a finite number`);
        }
        settings.push(`"${axis}" ${value}`);
    }

    return settings.length > 0 ? settings.join(", ") : undefined;
}
