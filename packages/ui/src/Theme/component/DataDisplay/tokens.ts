/**
 * Data display tokens mapped to Material 3 semantic roles.
 */
export const dataDisplayTokens = {
    list: {
        containerColor: "surface",
        contentColor: "onSurface",
        supportingColor: "onSurfaceVariant",
        hoverColor: "surfaceContainerLow",
        dividerColor: "outlineVariant",
        minItemHeight: "56px",
        horizontalPadding: "16px",
        verticalPadding: "8px",
    },
    dataTable: {
        headerColor: "surfaceContainer",
        headerContentColor: "onSurfaceVariant",
        rowColor: "surface",
        selectedRowColor: "secondaryContainer",
        selectedContentColor: "onSecondaryContainer",
        dividerColor: "outlineVariant",
        hoverColor: "surfaceContainerLow",
        shape: "medium",
        rowMinHeight: "52px",
        cellPaddingInline: "16px",
        cellPaddingBlock: "12px",
    },
} as const;

export type DataDisplayTokens = typeof dataDisplayTokens;
