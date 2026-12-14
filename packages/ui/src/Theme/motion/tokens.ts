
export const motionSchemeTokens = {
    standard: {
        fast: {
            spatial: {
                damping: 0.9,
                stiffness: 1400,
            },
            effects: {
                damping: 1,
                stiffness: 3800,
            },
        },
        default: {
            spatial: {
                damping: 0.9,
                stiffness: 700,
            },
            effects: {
                damping: 1,
                stiffness: 1600,
            },
        },
        slow: {
            spatial: {
                damping: 0.9,
                stiffness: 300,
            },
            effects: {
                damping: 1,
                stiffness: 800,
            },
        },
    },
    expressive: {
        fast: {
            spatial: {
                damping: 0.6,
                stiffness: 800,
            },
            effects: {
                damping: 1,
                stiffness: 3800,
            },
        },
        default: {
            spatial: {
                damping: 0.8,
                stiffness: 380,
            },
            effects: {
                damping: 1,
                stiffness: 1600,
            },
        },
        slow: {
            spatial: {
                damping: 0.8,
                stiffness: 200,
            },
            effects: {
                damping: 1,
                stiffness: 800,
            },
        },
    },
} as const;

export type MotionScheme = keyof typeof motionSchemeTokens;

export const motionScheme: MotionScheme = "expressive";
export const motionTokens = motionSchemeTokens[motionScheme];

export function getMotionTokens(scheme: MotionScheme = motionScheme) {
    return motionSchemeTokens[scheme];
}

export type MotionTokens = (typeof motionSchemeTokens)[MotionScheme];
export type MotionSpeed = keyof MotionTokens;
export type MotionProperty = keyof MotionTokens[MotionSpeed];


/** Material motion duration scale for CSS transitions and animations. */
export const motionDurationTokens = {
    short1: "50ms",
    short2: "100ms",
    short3: "150ms",
    short4: "200ms",
    medium1: "250ms",
    medium2: "300ms",
    medium3: "350ms",
    medium4: "400ms",
    long1: "450ms",
    long2: "500ms",
    long3: "550ms",
    long4: "600ms",
    extraLong1: "700ms",
    extraLong2: "800ms",
    extraLong3: "900ms",
    extraLong4: "1000ms",
} as const;

/**
 * CSS easing curves used where a transition does not sample a physics spring.
 * `emphasized` is replaced at module init with the expressive effects spring
 * as a CSS `linear()` timing function, so it is not a copy of `standard`.
 * Shape morph uses the spatial spring variables instead.
 */
export const motionEasingTokens = {
    linear: "linear",
    standard: "cubic-bezier(0.2, 0, 0, 1)",
    standardAccelerate: "cubic-bezier(0.3, 0, 1, 1)",
    standardDecelerate: "cubic-bezier(0, 0, 0, 1)",
    emphasized: "cubic-bezier(0.3, 0, 0, 1)",
    emphasizedAccelerate: "cubic-bezier(0.3, 0, 0.8, 0.15)",
    emphasizedDecelerate: "cubic-bezier(0.05, 0.7, 0.1, 1)",
};

export const motionSystemTokens = {
    duration: motionDurationTokens,
    easing: motionEasingTokens,
} as const;

export type MotionDurationToken = keyof typeof motionDurationTokens;
export type MotionEasingToken = keyof typeof motionEasingTokens;
