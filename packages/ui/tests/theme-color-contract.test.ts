import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createThemeVariables } from "../src/Theme/generator";
import { darkColorRoles, lightColorRoles } from "../src/Theme/color/roles";
import { createColorVariables } from "../src/Theme/color/tokens";
import { colorSchemeNames, resolveColorOptions, type ColorThemeOptions } from "../src/Theme/color/scheme";
import { createColorTheme, createColorThemeCss, createTonalPalettes, colorPaletteTones } from "../src/Theme/color/theme";
import { applyColorVariables } from "../src/Theme/color/document";
import { validateTokenReferences } from "../src/Theme/utils/validate";

test("light and dark expose identical color role names and hex colors", () => {
    const light = createColorVariables(lightColorRoles);
    const dark = createColorVariables(darkColorRoles);
    assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
    for (const value of [...Object.values(light), ...Object.values(dark)]) {
        assert.match(value, /^#[0-9a-f]{6}$/i);
    }
});

test("all generated token references resolve for light and dark", () => {
    for (const roles of [lightColorRoles, darkColorRoles]) {
        assert.deepEqual(validateTokenReferences({
            ...createColorVariables(roles), ...createThemeVariables(),
        }), []);
    }
});

test("color factory preserves the default light and dark roles", () => {
    assert.deepEqual(createColorTheme(), { light: lightColorRoles, dark: darkColorRoles });
    const css = createColorThemeCss();
    assert.ok(css.includes(':root[data-yakad-theme="dark"]'));
    assert.ok(css.includes(`--md-sys-color-primary: ${lightColorRoles.primary};`));
    assert.ok(css.includes(`--md-sys-color-primary: ${darkColorRoles.primary};`));
});

test("color options validate opaque hex, known variants and contrast", () => {
    assert.equal(resolveColorOptions({ seedColor: "ABCDEF" }).seedColor, "#abcdef");
    for (const seedColor of ["#fff", "#12345678", "#zzzzzz", "red", "#ffffff;", "##ffffff", "#ffffff\n"]) {
        assert.throws(() => resolveColorOptions({ seedColor }), TypeError);
    }
    for (const contrastLevel of [-1.01, 1.01, NaN, Infinity]) {
        assert.throws(() => resolveColorOptions({ contrastLevel }), RangeError);
    }
    assert.equal(resolveColorOptions({ contrastLevel: -1 }).contrastLevel, -1);
    assert.equal(resolveColorOptions({ platform: "watch" }).platform, "watch");
    assert.throws(() => resolveColorOptions({ platform: "desktop" } as unknown as ColorThemeOptions), RangeError);
    assert.throws(() => resolveColorOptions({ colorScheme: "unknown" } as unknown as ColorThemeOptions), RangeError);
    for (const colorScheme of ["content", "fidelity", "monochrome", "rainbow", "fruit-salad"] as const) {
        assert.ok(colorSchemeNames.includes(colorScheme), colorScheme);
    }
});

function luminance(hex: string): number {
    const channels = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
        .map(c => c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
}
function contrast(a: string, b: string): number {
    const values = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (values[0] + 0.05) / (values[1] + 0.05);
}

test("supported schemes, seeds and contrast levels keep the role contract", () => {
    const names = Object.keys(lightColorRoles).sort();
    const themeVariables = createThemeVariables();
    for (const colorScheme of colorSchemeNames) {
        for (const seedColor of ["#6750A4", "#006B5F", "#A33E35"]) {
            for (const contrastLevel of [0, 0.5, 1]) {
                const theme = createColorTheme({ colorScheme, seedColor, contrastLevel });
                for (const roles of [theme.light, theme.dark]) {
                    const detail = `${colorScheme}/${seedColor}/${contrastLevel}`;
                    assert.deepEqual(Object.keys(roles).sort(), names, detail);
                    for (const color of Object.values(roles)) assert.match(color, /^#[0-9a-f]{6}$/i, detail);
                    assert.deepEqual(validateTokenReferences({ ...createColorVariables(roles), ...themeVariables }), [], detail);
                    assert.ok(contrast(roles.onSurface, roles.surface) >= 4.5, `onSurface: ${detail}`);
                }
            }
        }
    }
});

test("seed, scheme and contrast changes affect generated colors", () => {
    const baseline = createColorTheme();
    assert.notDeepEqual(createColorTheme({ seedColor: "#006B5F" }), baseline);
    assert.notDeepEqual(createColorTheme({ colorScheme: "vibrant" }), baseline);
    assert.notDeepEqual(createColorTheme({ contrastLevel: 1 }), baseline);
    assert.notDeepEqual(createColorTheme({ contrastLevel: -1 }), baseline);
    assert.notDeepEqual(createColorTheme({ colorScheme: "content" }), baseline);
    assert.notDeepEqual(createColorTheme({ platform: "watch" }), baseline);
    assert.notDeepEqual(baseline.light, baseline.dark);
});

test("tonal palette inspection exposes six palettes and valid hex tones", () => {
    const palettes = createTonalPalettes(false);
    assert.equal(Object.keys(palettes).length, 6);
    for (const palette of Object.values(palettes)) {
        assert.deepEqual(Object.keys(palette).map(Number), [...colorPaletteTones]);
        for (const value of Object.values(palette)) assert.match(value, /^#[0-9a-f]{6}$/i);
    }
});

test("runtime variables restore prior inline styles without clobbering later writes", () => {
    const values = new Map<string, { value: string; priority: string }>();
    const style = {
        getPropertyValue: (key: string) => values.get(key)?.value ?? "",
        getPropertyPriority: (key: string) => values.get(key)?.priority ?? "",
        setProperty: (key: string, value: string | null, priority = "") => { values.set(key, { value: value ?? "", priority }); },
        removeProperty: (key: string) => { const old = values.get(key)?.value ?? ""; values.delete(key); return old; },
    };
    style.setProperty("--md-sys-color-primary", "#112233", "important");
    const cleanup = applyColorVariables(style, {
        "--md-sys-color-primary": "#abcdef",
        "--md-sys-color-surface": "#ffffff",
        "--md-sys-color-outline": "#123456",
    });
    assert.equal(style.getPropertyValue("--md-sys-color-primary"), "#abcdef");
    style.setProperty("--md-sys-color-outline", "#999999");
    cleanup();
    assert.equal(style.getPropertyValue("--md-sys-color-primary"), "#112233");
    assert.equal(style.getPropertyPriority("--md-sys-color-primary"), "important");
    assert.equal(style.getPropertyValue("--md-sys-color-surface"), "");
    assert.equal(style.getPropertyValue("--md-sys-color-outline"), "#999999");
});
