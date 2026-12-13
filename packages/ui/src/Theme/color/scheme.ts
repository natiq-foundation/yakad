import {
    Hct,
    SchemeContent,
    SchemeExpressive,
    SchemeFidelity,
    SchemeFruitSalad,
    SchemeMonochrome,
    SchemeNeutral,
    SchemeRainbow,
    SchemeTonalSpot,
    SchemeVibrant,
} from "@material/material-color-utilities";
import { sourceColor } from "./source";
import { sourceHct } from "./hct";
import { hexToArgb, normalizeSeedColor } from "./utils";

export const colorSpecVersion = "2025" as const;
export const colorPlatforms = ["phone", "watch"] as const;
export type ColorPlatform = (typeof colorPlatforms)[number];
/** Default Material Color Utilities platform. Not a viewport breakpoint. */
export const colorPlatform: ColorPlatform = "phone";
export const colorContrastLevel = 0;

export const colorSchemeNames = [
    "expressive",
    "tonal-spot",
    "vibrant",
    "neutral",
    "content",
    "fidelity",
    "monochrome",
    "rainbow",
    "fruit-salad",
] as const;
export type ColorSchemeName = (typeof colorSchemeNames)[number];

export interface ColorThemeOptions {
    seedColor?: string;
    colorScheme?: ColorSchemeName;
    /** Material contrast from -1 (reduced) through 0 (standard) to 1 (high). */
    contrastLevel?: number;
    /** Algorithm platform. Defaults to phone. */
    platform?: ColorPlatform;
}

const colorSchemeConstructors = {
    expressive: SchemeExpressive,
    "tonal-spot": SchemeTonalSpot,
    vibrant: SchemeVibrant,
    neutral: SchemeNeutral,
    content: SchemeContent,
    fidelity: SchemeFidelity,
    monochrome: SchemeMonochrome,
    rainbow: SchemeRainbow,
    "fruit-salad": SchemeFruitSalad,
} as const;

export function resolveColorOptions({
    seedColor = sourceColor,
    colorScheme = "expressive",
    contrastLevel = colorContrastLevel,
    platform = colorPlatform,
}: ColorThemeOptions = {}): Required<ColorThemeOptions> {
    if (!colorSchemeNames.includes(colorScheme)) {
        throw new RangeError(`Unsupported color scheme: ${colorScheme}`);
    }
    if (!colorPlatforms.includes(platform)) {
        throw new RangeError(`Unsupported color platform: ${platform}`);
    }
    if (!Number.isFinite(contrastLevel) || contrastLevel < -1 || contrastLevel > 1) {
        throw new RangeError("contrastLevel must be between -1 and 1");
    }
    return {
        seedColor: normalizeSeedColor(seedColor),
        colorScheme,
        contrastLevel,
        platform,
    };
}

/** True when the options match the packaged default stylesheet. */
export function isBaselineColorTheme(options: Required<ColorThemeOptions>): boolean {
    return options.seedColor === sourceColor.toLowerCase()
        && options.colorScheme === "expressive"
        && options.contrastLevel === colorContrastLevel
        && options.platform === colorPlatform;
}

export function createColorScheme(isDark: boolean, options: ColorThemeOptions = {}) {
    const { seedColor, colorScheme, contrastLevel, platform } = resolveColorOptions(options);
    const hct = Hct.fromInt(hexToArgb(seedColor));
    const Scheme = colorSchemeConstructors[colorScheme];
    return new Scheme(hct, isDark, contrastLevel, colorSpecVersion, platform);
}

// Preserve the concrete types of the existing public defaults.
export const lightScheme = new SchemeExpressive(sourceHct, false, colorContrastLevel, colorSpecVersion, colorPlatform);
export const darkScheme = new SchemeExpressive(sourceHct, true, colorContrastLevel, colorSpecVersion, colorPlatform);
