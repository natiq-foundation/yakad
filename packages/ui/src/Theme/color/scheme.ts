import {
    Hct, SchemeExpressive, SchemeNeutral, SchemeTonalSpot, SchemeVibrant,
} from "@material/material-color-utilities";
import { sourceColor } from "./source";
import { sourceHct } from "./hct";
import { hexToArgb, normalizeSeedColor } from "./utils";

export const colorSpecVersion = "2025" as const;
export const colorPlatform = "phone" as const;
export const colorContrastLevel = 0;

// Keep the initial public contract limited to the supported 2025 variants.
export const colorSchemeNames = ["expressive", "tonal-spot", "vibrant", "neutral"] as const;
export type ColorSchemeName = typeof colorSchemeNames[number];

export interface ColorThemeOptions {
    seedColor?: string;
    colorScheme?: ColorSchemeName;
    contrastLevel?: number;
}

export function resolveColorOptions({
    seedColor = sourceColor,
    colorScheme = "expressive",
    contrastLevel = colorContrastLevel,
}: ColorThemeOptions = {}): Required<ColorThemeOptions> {
    if (!colorSchemeNames.includes(colorScheme)) {
        throw new RangeError(`Unsupported color scheme: ${colorScheme}`);
    }
    // Yakad exposes standard-to-high contrast, not reduced contrast.
    if (!Number.isFinite(contrastLevel) || contrastLevel < 0 || contrastLevel > 1) {
        throw new RangeError("contrastLevel must be between 0 and 1");
    }
    return { seedColor: normalizeSeedColor(seedColor), colorScheme, contrastLevel };
}

export function createColorScheme(isDark: boolean, options: ColorThemeOptions = {}) {
    const { seedColor, colorScheme, contrastLevel } = resolveColorOptions(options);
    const hct = Hct.fromInt(hexToArgb(seedColor));
    switch (colorScheme) {
        case "neutral": return new SchemeNeutral(hct, isDark, contrastLevel, colorSpecVersion, colorPlatform);
        case "tonal-spot": return new SchemeTonalSpot(hct, isDark, contrastLevel, colorSpecVersion, colorPlatform);
        case "vibrant": return new SchemeVibrant(hct, isDark, contrastLevel, colorSpecVersion, colorPlatform);
        default: return new SchemeExpressive(hct, isDark, contrastLevel, colorSpecVersion, colorPlatform);
    }
}

// Preserve the concrete types of the existing public defaults.
export const lightScheme = new SchemeExpressive(sourceHct, false, colorContrastLevel, colorSpecVersion, colorPlatform);
export const darkScheme = new SchemeExpressive(sourceHct, true, colorContrastLevel, colorSpecVersion, colorPlatform);
