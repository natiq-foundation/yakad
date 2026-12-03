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
} as const;

export type LayoutTokens = typeof layoutTokens;
export type SpacingToken = keyof typeof layoutTokens.spacing;
export type BreakpointToken = keyof typeof layoutTokens.breakpoint;