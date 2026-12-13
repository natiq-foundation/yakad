import {
    windowSizeClassBreakpoints,
    type WindowWidthSizeClass,
} from "../Theme/layout/window-size-class";

export const navigationSlotSizes = ["compact", "medium", "expanded", "large", "extraLarge"] as const;
export type NavigationSlotSize = (typeof navigationSlotSizes)[number];

const widthQuery = (width: number) => `(min-width: ${width}px)`;

/** Server markup always uses the compact class so the first render is deterministic. */
export function getServerWindowWidthSizeClass(): WindowWidthSizeClass {
    return "compact";
}

/** Matches the generated `yakad-window` media queries. */
export function readWindowWidthSizeClass(): WindowWidthSizeClass {
    const { medium, expanded, large, extraLarge } = windowSizeClassBreakpoints.width;
    if (window.matchMedia(widthQuery(extraLarge)).matches) return "extraLarge";
    if (window.matchMedia(widthQuery(large)).matches) return "large";
    if (window.matchMedia(widthQuery(expanded)).matches) return "expanded";
    if (window.matchMedia(widthQuery(medium)).matches) return "medium";
    return "compact";
}

export function subscribeWindowWidthSizeClass(onChange: () => void): () => void {
    const { medium, expanded, large, extraLarge } = windowSizeClassBreakpoints.width;
    const queries = [medium, expanded, large, extraLarge].map((width) => window.matchMedia(widthQuery(width)));
    for (const query of queries) query.addEventListener("change", onChange);
    return () => {
        for (const query of queries) query.removeEventListener("change", onChange);
    };
}

/**
 * The active slot is the largest supplied layout that fits the window.
 * A larger omitted slot keeps the previous one. A window smaller than every
 * supplied slot mounts nothing.
 */
export function selectNavigationSlot<T>(
    size: WindowWidthSizeClass,
    slots: Partial<Record<NavigationSlotSize, T>>,
): NavigationSlotSize | undefined {
    const start = navigationSlotSizes.indexOf(size);
    for (let index = start; index >= 0; index -= 1) {
        const candidate = navigationSlotSizes[index];
        if (slots[candidate] !== undefined) return candidate;
    }
    return undefined;
}
