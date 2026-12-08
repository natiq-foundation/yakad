/**
 * Expressive action and adaptive navigation tokens.
 * These are YAKAD component-level mappings to Material 3 system roles.
 */
export const actionsTokens = {
    fab: {
        primary: {
            containerColor: "primaryContainer",
            contentColor: "onPrimaryContainer",
        },
        surface: {
            containerColor: "surfaceContainerHigh",
            contentColor: "primary",
        },
        secondary: {
            containerColor: "secondaryContainer",
            contentColor: "onSecondaryContainer",
        },
        tertiary: {
            containerColor: "tertiaryContainer",
            contentColor: "onTertiaryContainer",
        },
        elevation: "level3",
        shape: "large",
        smallSize: "40px",
        mediumSize: "56px",
        largeSize: "96px",
        iconSize: "24px",
        extendedHeight: "56px",
        extendedPaddingInline: "20px",
    },
    toggleButton: {
        containerColor: "surfaceContainerLow",
        selectedContainerColor: "secondaryContainer",
        contentColor: "onSurface",
        selectedContentColor: "onSecondaryContainer",
        outlineColor: "outline",
        shape: "full",
        minHeight: "40px",
        horizontalPadding: "16px",
    },
    splitButton: {
        shape: "full",
        triggerWidth: "48px",
    },
    toolbar: {
        containerColor: "surfaceContainer",
        contentColor: "onSurface",
        shape: "large",
        elevation: "level2",
        gap: "8px",
        padding: "8px",
        itemSize: "40px",
    },
    carousel: {
        gap: "16px",
        controlContainerColor: "surfaceContainerHigh",
        controlContentColor: "onSurface",
    },
    navigationRail: {
        compactWidth: "72px",
        standardWidth: "80px",
        wideWidth: "96px",
    },
} as const;

export type ActionsTokens = typeof actionsTokens;
