import * as React from "react";
import styles from "./Container.module.css";
import {
    createResponsiveStyleVariables,
    resolveLayoutCssValue,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export interface ContainerProps extends React.ComponentPropsWithoutRef<"div"> {
    /** Maximum inline size. Accepts a CSS value or a responsive window-size map. */
    maxWidth?: ResponsiveValue<NonNullable<React.CSSProperties["maxWidth"]>>;
    /** Inline padding. Spacing token names and CSS lengths are accepted. */
    paddingInline?: ResponsiveValue<LayoutSpacingValue>;
    /** Block padding. Spacing token names and CSS lengths are accepted. */
    paddingBlock?: ResponsiveValue<LayoutSpacingValue>;
    centered?: boolean;
}

export const Container = React.forwardRef<HTMLDivElement, ContainerProps>(
    function Container(
        {
            maxWidth,
            paddingInline,
            paddingBlock,
            centered = true,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const {
            maxWidth: styleMaxWidth,
            paddingInline: stylePaddingInline,
            paddingBlock: stylePaddingBlock,
            ...otherStyle
        } = style ?? {};
        const resolvedMaxWidth = maxWidth ?? styleMaxWidth;
        const resolvedPaddingInline = paddingInline ?? stylePaddingInline;
        const resolvedPaddingBlock = paddingBlock ?? stylePaddingBlock;
        const layoutStyle = {
            ...otherStyle,
            ...createResponsiveStyleVariables(
                resolvedMaxWidth as ResponsiveValue<NonNullable<React.CSSProperties["maxWidth"]>> | undefined,
                "--yakad-container-max-width",
                resolveLayoutCssValue,
            ),
            ...createResponsiveStyleVariables(
                resolvedPaddingInline as ResponsiveValue<LayoutSpacingValue> | undefined,
                "--yakad-container-padding-inline",
            ),
            ...createResponsiveStyleVariables(
                resolvedPaddingBlock as ResponsiveValue<LayoutSpacingValue> | undefined,
                "--yakad-container-padding-block",
            ),
        } as React.CSSProperties;

        return (
            <div
                {...restProps}
                ref={ref}
                className={[styles.container, centered && styles.centered, className]
                    .filter(Boolean)
                    .join(" ")}
                style={layoutStyle}
            />
        );
    },
);

Container.displayName = "Container";
