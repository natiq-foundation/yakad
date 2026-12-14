import { robotoFlexBrandFamily, robotoFlexPlainFamily } from "./font";

export const typefaceTokens = {
    brand: robotoFlexBrandFamily,
    plain: robotoFlexPlainFamily,
} as const;

export type TypefaceToken = keyof typeof typefaceTokens;

export const typographyTokens = {
    display: {
        large: {
            fontFamily: "brand",
            fontSize: "3.5625rem",
            lineHeight: "4rem",
            fontWeight: 400,
            letterSpacing: "-0.015625rem",
        },
        medium: {
            fontFamily: "brand",
            fontSize: "2.8125rem",
            lineHeight: "3.25rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
        small: {
            fontFamily: "brand",
            fontSize: "2.25rem",
            lineHeight: "2.75rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
    },
    headline: {
        large: {
            fontFamily: "brand",
            fontSize: "2rem",
            lineHeight: "2.5rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
        medium: {
            fontFamily: "brand",
            fontSize: "1.75rem",
            lineHeight: "2.25rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
        small: {
            fontFamily: "brand",
            fontSize: "1.5rem",
            lineHeight: "2rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
    },
    title: {
        large: {
            fontFamily: "brand",
            fontSize: "1.375rem",
            lineHeight: "1.75rem",
            fontWeight: 400,
            letterSpacing: 0,
        },
        medium: {
            fontFamily: "plain",
            fontSize: "1rem",
            lineHeight: "1.5rem",
            fontWeight: 500,
            letterSpacing: "0.009375rem",
        },
        small: {
            fontFamily: "plain",
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 500,
            letterSpacing: "0.00625rem",
        },
    },
    body: {
        large: {
            fontFamily: "plain",
            fontSize: "1rem",
            lineHeight: "1.5rem",
            fontWeight: 400,
            letterSpacing: "0.03125rem",
        },
        medium: {
            fontFamily: "plain",
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 400,
            letterSpacing: "0.015625rem",
        },
        small: {
            fontFamily: "plain",
            fontSize: "0.75rem",
            lineHeight: "1rem",
            fontWeight: 400,
            letterSpacing: "0.025rem",
        },
    },
    label: {
        large: {
            fontFamily: "plain",
            fontSize: "0.875rem",
            lineHeight: "1.25rem",
            fontWeight: 500,
            letterSpacing: "0.00625rem",
        },
        medium: {
            fontFamily: "plain",
            fontSize: "0.75rem",
            lineHeight: "1rem",
            fontWeight: 500,
            letterSpacing: "0.03125rem",
        },
        small: {
            fontFamily: "plain",
            fontSize: "0.6875rem",
            lineHeight: "1rem",
            fontWeight: 500,
            letterSpacing: "0.03125rem",
        },
    },
} as const;

export type TypographyTokens = typeof typographyTokens;
export type TypographyRole = keyof TypographyTokens;
export type TypographySize<R extends TypographyRole> =
    keyof TypographyTokens[R];

export interface TypographyStyle {
    fontFamily: TypefaceToken;
    fontSize: string;
    lineHeight: string;
    fontWeight: number;
    letterSpacing: string | number;
    /** Roboto Flex `wdth` axis. Material's variable emphasized scale uses 100. */
    fontWidth?: number;
    /** Roboto Flex `GRAD` axis. Material's variable emphasized scale uses 0. */
    fontGrade?: number;
}

export type TypographyScale = {
    [Role in TypographyRole]: Record<"large" | "medium" | "small", TypographyStyle>;
};

function emphasized(
    style: TypographyStyle,
    fontWeight: number,
    letterSpacing: string | number = style.letterSpacing,
): TypographyStyle {
    // Variable emphasized tokens from the Material 3 type scale: wdth 100, GRAD 0.
    return { ...style, fontWeight, letterSpacing, fontWidth: 100, fontGrade: 0 };
}

/**
 * Material 3 Expressive's emphasized companion styles.
 * Size and line-height intentionally match the baseline scale so emphasis
 * does not cause layout reflow when a component changes state.
 */
export const emphasizedTypographyTokens: TypographyScale = {
    display: {
        large: emphasized(typographyTokens.display.large, 500, "0rem"),
        medium: emphasized(typographyTokens.display.medium, 500, "0rem"),
        small: emphasized(typographyTokens.display.small, 500, "0rem"),
    },
    headline: {
        large: emphasized(typographyTokens.headline.large, 500, "0rem"),
        medium: emphasized(typographyTokens.headline.medium, 500, "0rem"),
        small: emphasized(typographyTokens.headline.small, 500, "0rem"),
    },
    title: {
        large: emphasized(typographyTokens.title.large, 500, "0rem"),
        medium: emphasized(typographyTokens.title.medium, 700, "0.009375rem"),
        small: emphasized(typographyTokens.title.small, 700, "0.00625rem"),
    },
    body: {
        large: emphasized(typographyTokens.body.large, 500, "0.009375rem"),
        medium: emphasized(typographyTokens.body.medium, 500, "0.015625rem"),
        small: emphasized(typographyTokens.body.small, 500, "0.025rem"),
    },
    label: {
        large: emphasized(typographyTokens.label.large, 700, "0.00625rem"),
        medium: emphasized(typographyTokens.label.medium, 700, "0.03125rem"),
        small: emphasized(typographyTokens.label.small, 700, "0.03125rem"),
    },
};