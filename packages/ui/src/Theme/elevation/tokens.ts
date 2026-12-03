
import type { ColorRole } from "../color/roles";

export type ElevationLevel = "level0" | "level1" | "level2" | "level3" | "level4" | "level5";

export const elevationTokens = {
    level0: {
        value: 0,
        shadow: "none",
    },
    level1: {
        value: 1,
        shadow: "0px 1px 2px 0px rgb(0 0 0 / 30%), 0px 1px 3px 1px rgb(0 0 0 / 15%)",
    },
    level2: {
        value: 3,
        shadow: "0px 1px 2px 0px rgb(0 0 0 / 30%), 0px 2px 6px 2px rgb(0 0 0 / 15%)",
    },
    level3: {
        value: 6,
        shadow: "0px 1px 3px 0px rgb(0 0 0 / 30%), 0px 4px 8px 3px rgb(0 0 0 / 15%)",
    },
    level4: {
        value: 8,
        shadow: "0px 2px 3px 0px rgb(0 0 0 / 30%), 0px 6px 10px 4px rgb(0 0 0 / 15%)",
    },
    level5: {
        value: 12,
        shadow: "0px 4px 4px 0px rgb(0 0 0 / 30%), 0px 8px 12px 6px rgb(0 0 0 / 15%)",
    },
} as const;

export type ElevationTokens = typeof elevationTokens;

/**
 * YAKAD's suggested surface-role progression for layered surfaces.
 * Material surface-container roles are not rigidly bound to elevation levels;
 * consumers may choose a different role for a particular component.
 */
export const elevationSurfaceRoles = {
    level0: "surface",
    level1: "surfaceContainerLow",
    level2: "surfaceContainer",
    level3: "surfaceContainerHigh",
    level4: "surfaceContainerHighest",
    level5: "surfaceContainerHighest",
} as const satisfies Record<ElevationLevel, ColorRole>;
