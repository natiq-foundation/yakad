import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { lightColorRoles } from "./color/roles";
import { createColorVariables } from "./color/tokens";
import { generatedThemePath } from "./css/paths";
import {
    findUnemittedStyleReferences,
    readPackageStylesheets,
} from "./css/verify";
import { createWindowClassCss } from "./layout/window-media";
import { themeTokens } from "./theme";
import { createSpringMotionVariables } from "./motion/spring";
import { createShapeMorphVariables } from "./shape/morph";
import { createCssRule, flattenTokens, type CssVariables } from "./utils/css";
import {
    typographyTokens,
    emphasizedTypographyTokens,
    typefaceTokens,
    type TypographyScale,
} from "./typography/tokens";

function addTypographyScaleVariables(
    variables: CssVariables,
    scale: TypographyScale,
    prefixBase: string,
): void {
    for (const [role, sizes] of Object.entries(scale)) {
        for (const [size, properties] of Object.entries(sizes)) {
            const prefix = `${prefixBase}-${role}-${size}`;
            const family = `var(--md-ref-typeface-${properties.fontFamily})`;

            // `font-family` must use `-family`. `-font` is a complete `font`
            // shorthand (weight, size, line-height, family). Letter-spacing
            // stays on `-tracking` because it is not part of the shorthand.
            const fontWidth = properties.fontWidth ?? 100;
            const fontGrade = properties.fontGrade ?? 0;

            variables[`${prefix}-family`] = family;
            variables[`${prefix}-font`] = `${properties.fontWeight} ${properties.fontSize}/${properties.lineHeight} ${family}`;
            variables[`${prefix}-size`] = properties.fontSize;
            variables[`${prefix}-line-height`] = properties.lineHeight;
            variables[`${prefix}-weight`] = properties.fontWeight;
            variables[`${prefix}-tracking`] = properties.letterSpacing;
            variables[`${prefix}-wdth`] = fontWidth;
            variables[`${prefix}-grad`] = fontGrade;
            variables[`${prefix}-variation`] = `"wdth" ${fontWidth}, "GRAD" ${fontGrade}`;
        }
    }
}

function createTypographyVariables(): CssVariables {
    const variables: CssVariables = {
        "--md-ref-typeface-brand": typefaceTokens.brand,
        "--md-ref-typeface-plain": typefaceTokens.plain,
    };

    addTypographyScaleVariables(variables, typographyTokens, "--md-sys-typescale");
    addTypographyScaleVariables(
        variables,
        emphasizedTypographyTokens,
        "--md-sys-typescale-emphasized",
    );

    return variables;
}


export function createThemeVariables(): CssVariables {
    const variables: CssVariables = {
        ...createTypographyVariables(),
        ...flattenTokens(themeTokens.shape, "--md-sys-shape-corner"),
        ...createShapeMorphVariables(),
        ...Object.fromEntries(
            Object.entries(themeTokens.elevation).map(([level, token]) => [
                `--md-sys-elevation-${level}`,
                token.shadow,
            ])
        ),
        ...Object.fromEntries(
            Object.entries(themeTokens.elevation).map(([level, token]) => [
                `--yakad-elevation-${level}-value`,
                token.value,
            ])
        ),
        ...Object.fromEntries(
            Object.entries(themeTokens.elevationSurfaceRoles).map(([level, role]) => [
                `--yakad-elevation-${level}-surface`,
                `var(--md-sys-color-${role.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`)})`,
            ])
        ),
        ...flattenTokens(themeTokens.motion, "--yakad-motion"),
        ...flattenTokens(themeTokens.motionSchemes, "--yakad-motion-scheme"),
        ...flattenTokens(themeTokens.motionSystem, "--md-sys-motion"),
        ...createSpringMotionVariables(),
        ...flattenTokens(themeTokens.motionSpring, "--yakad-motion-spring"),
        ...flattenTokens(themeTokens.state, "--md-sys-state"),
        ...flattenTokens(themeTokens.layout.spacing, "--yakad-spacing"),
        ...flattenTokens(themeTokens.layout.breakpoint, "--yakad-breakpoint"),
        ...flattenTokens(themeTokens.layout.container, "--yakad-layout-container"),
        ...flattenTokens(themeTokens.layout.grid, "--yakad-layout-grid"),
        ...flattenTokens(themeTokens.density, "--yakad-density"),
        ...flattenTokens(themeTokens.typography.axes, "--yakad-typography-axis"),
        ...flattenTokens(
            themeTokens.component.button,
            "--md-comp-button"
        ),
        ...flattenTokens(
            themeTokens.component.textField,
            "--md-comp-text-field"
        ),
        ...flattenTokens(
            themeTokens.component.appBar,
            "--md-comp-top-app-bar"
        ),

        ...flattenTokens(
            themeTokens.component.card.elevatedCard,
            "--md-comp-elevated-card"
        ),
        ...flattenTokens(
            themeTokens.component.card.filledCard,
            "--md-comp-filled-card"
        ),
        ...flattenTokens(
            themeTokens.component.card.outlinedCard,
            "--md-comp-outlined-card"
        ),
        ...flattenTokens(
            themeTokens.component.checkbox,
            "--md-comp-checkbox"
        ),
        ...flattenTokens(
            themeTokens.component.navigationBar,
            "--md-comp-navigation-bar"
        ),
        ...flattenTokens(
            themeTokens.component.radio,
            "--md-comp-radio"
        ),
        ...flattenTokens(
            themeTokens.component.divider,
            "--md-comp-divider"
        ),
        ...flattenTokens(
            themeTokens.component.overlay,
            "--md-comp-overlay"
        ),
        ...flattenTokens(
            themeTokens.component.form,
            "--md-comp-form"
        ),
        ...flattenTokens(
            themeTokens.component.actions,
            "--md-comp-actions"
        ),
        ...flattenTokens(
            themeTokens.component.feedback,
            "--md-comp-feedback"
        ),
        ...flattenTokens(
            themeTokens.component.dataDisplay,
            "--md-comp-data-display"
        ),
    };

    return variables;
}


export function generateThemeCss(): string {
    return `${createCssRule(":root", createThemeVariables())}\n`;
}

export function emittedCustomProperties(): Set<string> {
    return new Set([
        ...Object.keys(createThemeVariables()),
        ...Object.keys(createColorVariables(lightColorRoles)),
    ]);
}

export function assertStylesheetsMatchTheme(packageRoot = process.cwd()): void {
    const missing = findUnemittedStyleReferences(
        readPackageStylesheets(packageRoot),
        emittedCustomProperties(),
    );

    if (missing.length > 0) {
        throw new Error(
            `CSS references custom properties the theme generator does not emit:\n${missing.join("\n")}`,
        );
    }
}

export function writeThemeCss(): string {
    assertStylesheetsMatchTheme();

    const output = generatedThemePath("theme.css");
    mkdirSync(dirname(output), { recursive: true });
    writeFileSync(output, generateThemeCss());
    writeFileSync(generatedThemePath("window.css"), createWindowClassCss());

    return output;
}

if (process.argv[1]?.replace(/\\/g, "/").endsWith("/Theme/generator.ts")) {
    writeThemeCss();
}