import { hexFromArgb } from "@material/material-color-utilities";
import { createColorScheme, type ColorThemeOptions } from "./scheme";
import { getColorRoles } from "./roles";
import { createColorVariables } from "./tokens";
import { createCssRule } from "../utils/css";

export function createColorTheme(options: ColorThemeOptions = {}) {
    return {
        light: getColorRoles(createColorScheme(false, options)),
        dark: getColorRoles(createColorScheme(true, options)),
    };
}

/** Load after the package stylesheet for pre-paint custom colors. */
export function createColorThemeCss(options: ColorThemeOptions = {}): string {
    const { light, dark } = createColorTheme(options);
    return [
        createCssRule(':root, :root[data-yakad-theme="light"]', createColorVariables(light)),
        createCssRule('.dark, :root[data-yakad-theme="dark"]', createColorVariables(dark)),
    ].join("\n\n") + "\n";
}

export const colorPaletteTones = [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 95, 98, 99, 100] as const;
export type ColorPaletteTone = typeof colorPaletteTones[number];
export type ColorPaletteName = "primary" | "secondary" | "tertiary" | "neutral" | "neutralVariant" | "error";

/** Inspect the reference palettes; components should use semantic roles instead. */
export function createTonalPalettes(isDark: boolean, options: ColorThemeOptions = {}): Record<ColorPaletteName, Record<ColorPaletteTone, string>> {
    const scheme = createColorScheme(isDark, options);
    const palettes = {
        primary: scheme.primaryPalette,
        secondary: scheme.secondaryPalette,
        tertiary: scheme.tertiaryPalette,
        neutral: scheme.neutralPalette,
        neutralVariant: scheme.neutralVariantPalette,
        error: scheme.errorPalette,
    };
    return Object.fromEntries(Object.entries(palettes).map(([name, palette]) => [
        name, Object.fromEntries(colorPaletteTones.map(tone => [tone, hexFromArgb(palette.tone(tone))])),
    ])) as Record<ColorPaletteName, Record<ColorPaletteTone, string>>;
}
