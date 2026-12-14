import { toKebabCase } from "../utils/css";
import type { ShapeToken } from "./tokens";

/**
 * Shape-morph presets for expressive interaction states.
 * Control states are used by toggle buttons and floating action buttons.
 * Container states are used by interactive cards. Navigation states are used
 * by the navigation-bar active indicator. Press timing comes from the
 * spatial spring, not from a one-off duration.
 */
export const shapeMorphTokens = {
    expressiveControl: {
        rest: "full",
        hover: "large",
        pressed: "medium",
        selected: "large",
        disabled: "full",
    },
    expressiveContainer: {
        rest: "large",
        hover: "largeIncreased",
        expanded: "extraLarge",
        selected: "extraLarge",
    },
    expressiveNavigation: {
        rest: "medium",
        hover: "large",
        active: "largeIncreased",
        selected: "extraLarge",
    },
} as const satisfies Record<string, Record<string, ShapeToken>>;

export type ShapeMorphPreset = keyof typeof shapeMorphTokens;
export type ShapeMorphState<P extends ShapeMorphPreset> = keyof typeof shapeMorphTokens[P];

export function getShapeMorphToken<P extends ShapeMorphPreset>(
    preset: P,
    state: ShapeMorphState<P>,
): ShapeToken {
    return shapeMorphTokens[preset][state] as ShapeToken;
}

/** Resolve a morph state to its generated CSS custom property. */
export function resolveShapeMorph<P extends ShapeMorphPreset>(
    preset: P,
    state: ShapeMorphState<P>,
): string {
    const token = getShapeMorphToken(preset, state);
    return `var(--md-sys-shape-corner-${toKebabCase(token)})`;
}

export function createShapeMorphVariables(): Record<string, string> {
    const variables: Record<string, string> = {};

    for (const preset of Object.keys(shapeMorphTokens) as ShapeMorphPreset[]) {
        for (const state of Object.keys(shapeMorphTokens[preset]) as Array<ShapeMorphState<typeof preset>>) {
            const token = getShapeMorphToken(preset, state);
            variables[`--yakad-shape-morph-${toKebabCase(preset)}-${toKebabCase(String(state))}`] =
                `var(--md-sys-shape-corner-${toKebabCase(token)})`;
        }
    }

    return variables;
}
