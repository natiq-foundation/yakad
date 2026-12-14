/**
 * Feedback component tokens mapped to Material 3 semantic roles.
 */
export const feedbackTokens = {
    snackbar: {
        containerColor: "inverseSurface",
        contentColor: "inverseOnSurface",
        actionColor: "inversePrimary",
        shape: "extraSmall",
        elevation: "level3",
        minHeight: "48px",
        maxWidth: "560px",
        paddingInline: "16px",
        paddingBlock: "14px",
    },
    badge: {
        color: "error",
        contentColor: "onError",
        secondaryColor: "primary",
        secondaryContentColor: "onPrimary",
        smallSize: "6px",
        largeMinWidth: "16px",
        largeHeight: "16px",
        shape: "full",
    },
    progress: {
        activeColor: "primary",
        trackColor: "secondaryContainer",
        height: "4px",
        circularSize: "40px",
        circularStroke: "4px",
    },
    loadingIndicator: {
        color: "primary",
        containerColor: "primaryContainer",
        size: "48px",
        stroke: "4px",
    },
} as const;

export type FeedbackTokens = typeof feedbackTokens;
