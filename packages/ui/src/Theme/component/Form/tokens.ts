/**
 * YAKAD form and selection component tokens.
 * Values intentionally reference Material 3 system roles so that generated
 * component variables remain independent from individual primitives.
 */
export const formTokens = {
    switch: {
        track: {
            selectedColor: "var(--md-sys-color-primary, #6750a4)",
            unselectedColor: "var(--md-sys-color-surface-container-highest, #e6e0e9)",
            disabledColor: "var(--md-sys-color-on-surface, #1d1b20)",
        },
        thumb: {
            selectedColor: "var(--md-sys-color-on-primary, #fff)",
            unselectedColor: "var(--md-sys-color-outline, #79747e)",
            disabledColor: "var(--md-sys-color-on-surface, #1d1b20)",
        },
        shape: "var(--md-sys-shape-corner-full, 999px)",
    },
    slider: {
        activeTrackColor: "var(--md-sys-color-primary, #6750a4)",
        inactiveTrackColor: "var(--md-sys-color-secondary-container, #e8def8)",
        handleColor: "var(--md-sys-color-primary, #6750a4)",
        trackHeight: "4px",
        handleSize: "20px",
    },
    chip: {
        containerColor: "var(--md-sys-color-surface, #fff)",
        selectedContainerColor: "var(--md-sys-color-secondary-container, #e8def8)",
        contentColor: "var(--md-sys-color-on-surface-variant, #49454f)",
        selectedContentColor: "var(--md-sys-color-on-secondary-container, #1d192b)",
        outlineColor: "var(--md-sys-color-outline, #79747e)",
        shape: "var(--md-sys-shape-corner-small, 8px)",
    },
    select: {
        containerColor: "var(--md-sys-color-surface-container, #f3edf7)",
        contentColor: "var(--md-sys-color-on-surface, #1d1b20)",
        outlineColor: "var(--md-sys-color-outline, #79747e)",
        shape: "var(--md-sys-shape-corner-extra-small, 4px)",
        menuElevation: "var(--md-sys-elevation-level2, 0 3px 8px rgb(0 0 0 / 14%))",
    },
    searchBar: {
        containerColor: "var(--md-sys-color-surface-container-high, #ece6f0)",
        contentColor: "var(--md-sys-color-on-surface, #1d1b20)",
        placeholderColor: "var(--md-sys-color-on-surface-variant, #49454f)",
        shape: "var(--md-sys-shape-corner-full, 999px)",
        height: "56px",
    },
    textArea: {
        containerColor: "var(--md-sys-color-surface-container-highest, #e6e0e9)",
        contentColor: "var(--md-sys-color-on-surface, #1d1b20)",
        outlineColor: "var(--md-sys-color-outline, #79747e)",
        shape: "var(--md-sys-shape-corner-extra-small, 4px)",
    },
    datePicker: {
        containerColor: "var(--md-sys-color-surface-container-high, #ece6f0)",
        surfaceColor: "var(--md-sys-color-surface-container-high, #ece6f0)",
        selectedColor: "var(--md-sys-color-primary, #6750a4)",
        selectedContentColor: "var(--md-sys-color-on-primary, #fff)",
        shape: "var(--md-sys-shape-corner-extra-large, 28px)",
    },
    timePicker: {
        containerColor: "var(--md-sys-color-surface-container-high, #ece6f0)",
        selectedColor: "var(--md-sys-color-primary-container, #eaddff)",
        selectedContentColor: "var(--md-sys-color-on-primary-container, #21005d)",
        shape: "var(--md-sys-shape-corner-extra-large, 28px)",
    },
} as const;

export type FormTokens = typeof formTokens;
