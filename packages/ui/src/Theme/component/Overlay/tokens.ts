/**
 * YAKAD overlay component tokens.
 * These are implementation tokens layered on Material 3 system color,
 * shape, elevation, typography, and motion roles.
 */
export const overlayTokens = {
    scrim: {
        opacity: 0.32,
    },
    dialog: {
        width: "min(35rem, calc(100vw - 2rem))",
        maxBlockSize: "min(52rem, 88dvh, calc(100dvh - 2rem))",
        padding: "var(--yakad-spacing-extra-large, 1.5rem)",
        shape: "var(--md-sys-shape-corner-extra-large, 1.75rem)",
        surface: "var(--md-sys-color-surface-container-high, var(--md-sys-color-surface, #fff))",
        elevation: "var(--md-sys-elevation-level3, 0 6px 16px rgb(0 0 0 / 16%))",
    },
    popover: {
        minWidth: "12rem",
        maxWidth: "min(24rem, calc(100vw - 1rem))",
        maxBlockSize: "28rem",
        padding: "var(--yakad-spacing-small, 0.5rem)",
        shape: "var(--md-sys-shape-corner-large, 1rem)",
        surface: "var(--md-sys-color-surface-container, var(--md-sys-color-surface, #fff))",
        elevation: "var(--md-sys-elevation-level2, 0 3px 8px rgb(0 0 0 / 14%))",
    },
    menu: {
        minWidth: "13rem",
    },
    tooltip: {
        maxWidth: "min(20rem, calc(100vw - 1rem))",
        paddingBlock: "var(--yakad-spacing-small, 0.5rem)",
        paddingInline: "var(--yakad-spacing-medium, 0.75rem)",
        shape: "var(--md-sys-shape-corner-small, 0.5rem)",
        surface: "var(--md-sys-color-inverse-surface, #322f35)",
        contentColor: "var(--md-sys-color-inverse-on-surface, #f5eff7)",
        elevation: "var(--md-sys-elevation-level2, 0 3px 8px rgb(0 0 0 / 14%))",
    },
    bottomSheet: {
        maxWidth: "40rem",
        maxBlockSize: "88dvh",
        paddingInline: "var(--yakad-spacing-extra-large, 1.5rem)",
        shape: "var(--md-sys-shape-corner-extra-large, 1.75rem)",
        surface: "var(--md-sys-color-surface-container-low, var(--md-sys-color-surface, #fff))",
        elevation: "var(--md-sys-elevation-level3, 0 6px 16px rgb(0 0 0 / 16%))",
    },
} as const;

export type OverlayTokens = typeof overlayTokens;
