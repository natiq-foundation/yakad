export const buttonSizeTokens = {
    extraSmall: {
        containerHeight: "32px",
        contentPadding: {
            inline: "12px",
            block: "6px",
        },
        iconSize: "20px",
        iconLabelSpace: "4px",
        outlinedOutlineWidth: "1px",
        containerShape: {
            round: "var(--md-sys-shape-corner-full)",
            square: "var(--md-sys-shape-corner-medium)",
        },
        pressedContainerShape: "var(--md-sys-shape-corner-small)",
    },
    small: {
        containerHeight: "40px",
        contentPadding: {
            inline: "16px",
            block: "8px",
        },
        iconSize: "20px",
        iconLabelSpace: "8px",
        outlinedOutlineWidth: "1px",
        containerShape: {
            round: "var(--md-sys-shape-corner-full)",
            square: "var(--md-sys-shape-corner-medium)",
        },
        pressedContainerShape: "var(--md-sys-shape-corner-small)",
    },
    medium: {
        containerHeight: "56px",
        contentPadding: {
            inline: "24px",
            block: "16px",
        },
        iconSize: "24px",
        iconLabelSpace: "8px",
        outlinedOutlineWidth: "1px",
        containerShape: {
            round: "var(--md-sys-shape-corner-full)",
            square: "var(--md-sys-shape-corner-large)",
        },
        pressedContainerShape: "var(--md-sys-shape-corner-medium)",
    },
    large: {
        containerHeight: "96px",
        contentPadding: {
            inline: "48px",
            block: "32px",
        },
        iconSize: "32px",
        iconLabelSpace: "12px",
        outlinedOutlineWidth: "2px",
        containerShape: {
            round: "var(--md-sys-shape-corner-full)",
            square: "var(--md-sys-shape-corner-extra-large)",
        },
        pressedContainerShape: "var(--md-sys-shape-corner-large)",
    },
    extraLarge: {
        containerHeight: "136px",
        contentPadding: {
            inline: "64px",
            block: "48px",
        },
        iconSize: "40px",
        iconLabelSpace: "16px",
        outlinedOutlineWidth: "3px",
        containerShape: {
            round: "var(--md-sys-shape-corner-full)",
            square: "var(--md-sys-shape-corner-extra-large)",
        },
        pressedContainerShape: "var(--md-sys-shape-corner-large)",
    },
} as const;

const disabledLabelTokens = {
    disabledContentColor: "var(--md-sys-color-on-surface)",
    disabledContentOpacity: 0.38,
    disabledIconColor: "var(--md-sys-color-on-surface)",
    disabledIconOpacity: 0.38,
} as const;

const disabledContainerTokens = {
    disabledContainerColor: "var(--md-sys-color-on-surface)",
    disabledContainerOpacity: 0.12,
} as const;

const flatElevation = {
    default: "level0",
    hover: "level0",
    focus: "level0",
    pressed: "level0",
    disabled: "level0",
} as const;

export const buttonVariantTokens = {
    filled: {
        containerColor: "var(--md-sys-color-primary)",
        contentColor: "var(--md-sys-color-on-primary)",
        iconColor: "var(--md-sys-color-on-primary)",
        ...disabledContainerTokens,
        ...disabledLabelTokens,
        stateLayerColor: "var(--md-sys-color-on-primary)",
        elevation: flatElevation,
    },
    filledTonal: {
        containerColor: "var(--md-sys-color-secondary-container)",
        contentColor: "var(--md-sys-color-on-secondary-container)",
        iconColor: "var(--md-sys-color-on-secondary-container)",
        ...disabledContainerTokens,
        ...disabledLabelTokens,
        stateLayerColor: "var(--md-sys-color-on-secondary-container)",
        elevation: flatElevation,
    },
    elevated: {
        containerColor: "var(--md-sys-color-surface-container-low)",
        contentColor: "var(--md-sys-color-primary)",
        iconColor: "var(--md-sys-color-primary)",
        ...disabledContainerTokens,
        ...disabledLabelTokens,
        stateLayerColor: "var(--md-sys-color-primary)",
        elevation: {
            default: "level1",
            hover: "level2",
            focus: "level1",
            pressed: "level1",
            disabled: "level0",
        },
    },
    outlined: {
        containerColor: "transparent",
        contentColor: "var(--md-sys-color-primary)",
        iconColor: "var(--md-sys-color-primary)",
        disabledContainerColor: "transparent",
        ...disabledLabelTokens,
        outlineColor: "var(--md-sys-color-outline)",
        disabledOutlineColor: "var(--md-sys-color-on-surface)",
        disabledOutlineOpacity: 0.12,
        stateLayerColor: "var(--md-sys-color-primary)",
        elevation: flatElevation,
    },
    text: {
        containerColor: "transparent",
        contentColor: "var(--md-sys-color-primary)",
        iconColor: "var(--md-sys-color-primary)",
        disabledContainerColor: "transparent",
        ...disabledLabelTokens,
        stateLayerColor: "var(--md-sys-color-primary)",
        elevation: flatElevation,
    },
} as const;

export const buttonTokens = {
    sizes: buttonSizeTokens,
    variants: buttonVariantTokens,
    typography: {
        label: "var(--md-sys-typescale-label-large-family)",
    },
    shape: {
        default: "round",
        alternatives: ["round", "square"],
    },
    stateLayer: {
        hover: "var(--md-sys-state-hover-state-layer-opacity)",
        focus: "var(--md-sys-state-focus-state-layer-opacity)",
        pressed: "var(--md-sys-state-pressed-state-layer-opacity)",
    },
    motion: {
        shapeChange: "defaultEffects",
    },
} as const;