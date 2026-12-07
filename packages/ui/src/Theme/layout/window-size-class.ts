/** Material adaptive window-size breakpoints, in CSS pixels on the web. */
export const windowSizeClassBreakpoints = {
    width: {
        medium: 600,
        expanded: 840,
        large: 1200,
        extraLarge: 1600,
    },
    height: {
        medium: 480,
        expanded: 900,
    },
} as const;

export type WindowWidthSizeClass =
    | "compact"
    | "medium"
    | "expanded"
    | "large"
    | "extraLarge";

export type WindowHeightSizeClass = "compact" | "medium" | "expanded";

function assertValidDimension(value: number, dimension: string): void {
    if (!Number.isFinite(value) || value < 0) {
        throw new RangeError(`${dimension} must be a finite, non-negative number`);
    }
}

/** Classifies the available app-window width, not the physical device type. */
export function getWindowWidthSizeClass(width: number): WindowWidthSizeClass {
    assertValidDimension(width, "width");

    if (width < windowSizeClassBreakpoints.width.medium) return "compact";
    if (width < windowSizeClassBreakpoints.width.expanded) return "medium";
    if (width < windowSizeClassBreakpoints.width.large) return "expanded";
    if (width < windowSizeClassBreakpoints.width.extraLarge) return "large";
    return "extraLarge";
}

/** Classifies available app-window height independently from its width. */
export function getWindowHeightSizeClass(height: number): WindowHeightSizeClass {
    assertValidDimension(height, "height");

    if (height < windowSizeClassBreakpoints.height.medium) return "compact";
    if (height < windowSizeClassBreakpoints.height.expanded) return "medium";
    return "expanded";
}
