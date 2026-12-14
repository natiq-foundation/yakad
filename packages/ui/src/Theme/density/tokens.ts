/**
 * YAKAD density extension.
 *
 * Material 3 defines component density as an implementation concern rather
 * than one universal global spacing scale. These presets provide a shared
 * starting point for YAKAD components. List item height and padding read
 * the preset and the 4px unit; other components opt in through their own tokens.
 */
export const densityTokens = {
    unit: 4,
    minScale: -3,
    maxScale: 3,
    presets: {
        compact: -1,
        comfortable: 0,
        spacious: 1,
    },
} as const;

export type DensityPreset = keyof typeof densityTokens.presets;
export type DensityScale = number;
export type DensityValue = DensityPreset | DensityScale;

export function resolveDensityScale(value: DensityValue = "comfortable"): number {
    if (typeof value === "string") {
        if (!Object.prototype.hasOwnProperty.call(densityTokens.presets, value)) {
            throw new RangeError(`Unsupported density preset: ${value}`);
        }

        return densityTokens.presets[value as DensityPreset];
    }

    if (
        !Number.isInteger(value) ||
        value < densityTokens.minScale ||
        value > densityTokens.maxScale
    ) {
        throw new RangeError(
            `Density scale must be an integer between ${densityTokens.minScale} and ${densityTokens.maxScale}`,
        );
    }

    return value;
}

/** Returns the YAKAD density adjustment in CSS pixels. */
export function getDensityAdjustment(value: DensityValue = "comfortable"): string {
    return `${resolveDensityScale(value) * densityTokens.unit}px`;
}
