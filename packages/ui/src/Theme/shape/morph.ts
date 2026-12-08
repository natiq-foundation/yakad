import { toKebabCase } from "../utils/css";
import type { ShapeToken } from "./tokens";

/**
 * Optional YAKAD shape-morph presets for expressive interaction states.
 * These are implementation presets, not fixed Material component specs.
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

    for (const [preset, states] of Object.entries(shapeMorphTokens)) {
        for (const [state, token] of Object.entries(states)) {
            variables[`--yakad-shape-morph-${toKebabCase(preset)}-${toKebabCase(state)}`] =
                `var(--md-sys-shape-corner-${toKebabCase(token)})`;
        }
    }

    return variables;
}
