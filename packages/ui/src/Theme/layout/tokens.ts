export const layoutTokens = {
    spacing: {
        none: "0rem",
        micro: "0.125rem",
        extraSmall: "0.25rem",
        small: "0.5rem",
        medium: "0.75rem",
        large: "1rem",
        largeIncreased: "1.25rem",
        extraLarge: "1.5rem",
        extraExtraLarge: "2rem",
        extraExtraLargeIncreased: "2.5rem",
        section: "3rem",
        sectionLarge: "4rem",
        page: "4rem",
        pageLarge: "6rem",
    },
    breakpoint: {
        compact: "600px",
        medium: "840px",
        expanded: "1200px",
        large: "1600px",
    },
    /** Default page gutters by available app-window width. */
    container: {
        paddingInline: {
            compact: "1rem",
            medium: "1.5rem",
            expanded: "1.5rem",
            large: "1.5rem",
            extraLarge: "1.5rem",
        },
    },
    /** Default adaptive grid columns. These are layout defaults, not device classes. */
    grid: {
        columns: {
            compact: 4,
            medium: 8,
            expanded: 12,
            large: 12,
            extraLarge: 12,
        },
        gap: "var(--yakad-spacing-medium)",
        minColumnWidth: "16rem",
    },
} as const;

export type LayoutTokens = typeof layoutTokens;
export type SpacingToken = keyof typeof layoutTokens.spacing;
export type BreakpointToken = keyof typeof layoutTokens.breakpoint;