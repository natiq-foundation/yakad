import * as React from "react";
import classNames from "classnames";
import styles from "./Typography.module.css";
import {
    emphasizedTypographyTokens,
    typographyTokens,
    type TypographyRole,
    createFontVariationSettings,
    type TypographyFontAxes,
} from "../Theme/typography";
import { typefaceTokens } from "../Theme/typography/tokens";

export type TypographyVariant =
    | "display-large"
    | "display-medium"
    | "display-small"
    | "headline-large"
    | "headline-medium"
    | "headline-small"
    | "title-large"
    | "title-medium"
    | "title-small"
    | "body-large"
    | "body-medium"
    | "body-small"
    | "label-large"
    | "label-medium"
    | "label-small"
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6";

/** Supported semantic elements; arbitrary DOM element names are intentionally excluded. */
export type TypographyElement =
    | "h1"
    | "h2"
    | "h3"
    | "h4"
    | "h5"
    | "h6"
    | "p"
    | "span"
    | "strong"
    | "em"
    | "label"
    | "blockquote";

export type TypographyColor =
    | "default"
    | "primary"
    | "secondary"
    | "tertiary"
    | "error"
    | "muted"
    | "inverse";

export type TypographyAlign = "start" | "center" | "end" | "justify";

type TypographyScaleSize = "large" | "medium" | "small";

type DisplayHeadlineVariant =
    | "display-large"
    | "display-medium"
    | "display-small"
    | "headline-large"
    | "headline-medium"
    | "headline-small";

interface TypographyVariantConfig {
    role: TypographyRole;
    size: TypographyScaleSize;
    element: TypographyElement;
}

// Display and headline entries keep an element so the map stays uniform.
// Render refuses those variants unless the caller passes `as`.
const typographyVariantMap: Record<TypographyVariant, TypographyVariantConfig> = {
    "display-large": { role: "display", size: "large", element: "p" },
    "display-medium": { role: "display", size: "medium", element: "p" },
    "display-small": { role: "display", size: "small", element: "p" },
    "headline-large": { role: "headline", size: "large", element: "p" },
    "headline-medium": { role: "headline", size: "medium", element: "p" },
    "headline-small": { role: "headline", size: "small", element: "p" },
    "title-large": { role: "title", size: "large", element: "p" },
    "title-medium": { role: "title", size: "medium", element: "p" },
    "title-small": { role: "title", size: "small", element: "p" },
    "body-large": { role: "body", size: "large", element: "p" },
    "body-medium": { role: "body", size: "medium", element: "p" },
    "body-small": { role: "body", size: "small", element: "p" },
    "label-large": { role: "label", size: "large", element: "span" },
    "label-medium": { role: "label", size: "medium", element: "span" },
    "label-small": { role: "label", size: "small", element: "span" },
    h1: { role: "headline", size: "large", element: "h1" },
    h2: { role: "headline", size: "medium", element: "h2" },
    h3: { role: "headline", size: "small", element: "h3" },
    h4: { role: "title", size: "large", element: "h4" },
    h5: { role: "title", size: "medium", element: "h5" },
    h6: { role: "title", size: "small", element: "h6" },
};

/**
 * Presentational text. DOM event handlers (`onClick`, `onFocus`, and the rest of
 * `React.DOMAttributes`) are omitted: Typography does not own interaction.
 * `display-*` and `headline-*` require `as` so the document outline stays explicit.
 */
interface TypographySharedProps extends Omit<
    React.HTMLAttributes<HTMLElement>,
    "color" | keyof React.DOMAttributes<HTMLElement>
> {
    children?: React.ReactNode;
    /** Uses the matching Material 3 Expressive emphasized type token. */
    emphasized?: boolean;
    color?: TypographyColor;
    align?: TypographyAlign;
    /** Truncate to one line with an ellipsis. */
    truncate?: boolean;
    /** Clamp to a maximum number of lines. Ignored when truncate is true. */
    maxLines?: number;
    /** Optional variable-font axes; ignored by fonts that do not expose them. */
    fontAxes?: TypographyFontAxes;
    htmlFor?: string;
}

export type TypographyProps = TypographySharedProps & (
    | {
        /** Material 3 type role or semantic heading level. Defaults to body-medium. */
        variant?: Exclude<TypographyVariant, DisplayHeadlineVariant>;
        /** Changes the semantic element without changing the selected type role. */
        as?: TypographyElement;
    }
    | {
        /** Display and headline roles. `as` chooses the heading or other text element. */
        variant: DisplayHeadlineVariant;
        /** Required so display and headline roles do not silently render a paragraph. */
        as: TypographyElement;
    }
);

function assertExplicitHeadingElement(
    variant: TypographyVariant,
    as: TypographyElement | undefined,
) {
    if ((variant.startsWith("display-") || variant.startsWith("headline-")) && as === undefined) {
        throw new Error(
            `Typography variant "${variant}" requires an "as" element. Display and headline roles do not choose a heading for you.`,
        );
    }
}

function createTypographyTokenStyle(
    role: TypographyRole,
    size: TypographyScaleSize,
    emphasized: boolean,
): React.CSSProperties {
    const scale = emphasized ? emphasizedTypographyTokens : typographyTokens;
    const token = scale[role][size];
    const prefix = emphasized
        ? `--md-sys-typescale-emphasized-${role}-${size}`
        : `--md-sys-typescale-${role}-${size}`;
    const fallbackTypeface = typefaceTokens[token.fontFamily];

    return {
        fontFamily: `var(${prefix}-family, ${fallbackTypeface})`,
        fontSize: `var(${prefix}-size, ${token.fontSize})`,
        fontWeight: `var(${prefix}-weight, ${token.fontWeight})`,
        lineHeight: `var(${prefix}-line-height, ${token.lineHeight})`,
        letterSpacing: `var(${prefix}-tracking, ${token.letterSpacing})`,
        fontVariationSettings: `var(${prefix}-variation)`,
    };
}

/**
 * The single public text component for YAKAD. It maps Material 3 typography
 * tokens onto an explicit text element. `h1`–`h6` choose a heading. Display and
 * headline roles require `as` so a visual role is not silently a paragraph.
 */
export const Typography = React.forwardRef<HTMLElement, TypographyProps>(
    function Typography(
        {
            variant = "body-medium",
            as,
            emphasized = false,
            color = "default",
            align = "start",
            truncate = false,
            maxLines,
            fontAxes,
            className,
            style,
            children,
            ...restProps
        },
        ref,
    ) {
        assertExplicitHeadingElement(variant, as);
        const config = typographyVariantMap[variant];
        const Element = as ?? config.element;
        const lineClamp = typeof maxLines === "number" && Number.isFinite(maxLines)
            ? Math.max(1, Math.floor(maxLines))
            : undefined;
        const fontVariationSettings = createFontVariationSettings(fontAxes);
        const typographyStyle = {
            ...createTypographyTokenStyle(config.role, config.size, emphasized),
            ...(fontVariationSettings ? { fontVariationSettings } : {}),
            ...(fontAxes?.opticalSize !== undefined ? { fontOpticalSizing: "none" as const } : {}),
            ...(lineClamp !== undefined ? { "--yakad-typography-max-lines": lineClamp } : {}),
            ...style,
        } as React.CSSProperties;

        return React.createElement(
            Element as React.ElementType,
            {
                ...restProps,
                ref,
                className: classNames(styles.root, className),
                style: typographyStyle,
                "data-variant": variant,
                "data-role": config.role,
                "data-size": config.size,
                "data-emphasized": emphasized,
                "data-color": color,
                "data-align": align,
                "data-truncate": truncate,
                "data-clamp": lineClamp !== undefined && !truncate,
            },
            children,
        );
    },
);

Typography.displayName = "Typography";
