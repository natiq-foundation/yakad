import * as React from "react";
import classNames from "classnames";
import styles from "./Box.module.css";
import {
    createResponsiveStyleVariables,
    resolveLayoutCssValue,
    type LayoutCssValue,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export type BoxDisplay =
    | "block"
    | "inline"
    | "flex"
    | "inline-flex"
    | "grid"
    | "inline-grid"
    | "none";

export type BoxPosition = "static" | "relative" | "absolute" | "sticky" | "fixed";
export type BoxOverflow = "visible" | "hidden" | "clip" | "auto" | "scroll";

type ResponsiveLength = ResponsiveValue<LayoutCssValue>;

/**
 * A neutral layout primitive. It provides common sizing and spacing without
 * requiring consumers to write CSS classes or inline styles.
 */
export interface BoxProps extends React.ComponentPropsWithoutRef<"div"> {
    display?: BoxDisplay;
    position?: BoxPosition;
    overflow?: BoxOverflow;
    padding?: ResponsiveValue<LayoutSpacingValue>;
    paddingInline?: ResponsiveValue<LayoutSpacingValue>;
    paddingBlock?: ResponsiveValue<LayoutSpacingValue>;
    margin?: ResponsiveValue<LayoutSpacingValue>;
    marginInline?: ResponsiveValue<LayoutSpacingValue>;
    marginBlock?: ResponsiveValue<LayoutSpacingValue>;
    width?: ResponsiveLength;
    height?: ResponsiveLength;
    minWidth?: ResponsiveLength;
    maxWidth?: ResponsiveLength;
    minHeight?: ResponsiveLength;
    maxHeight?: ResponsiveLength;
}

export const Box = React.forwardRef<HTMLDivElement, BoxProps>(
    function Box(
        {
            display = "block",
            position = "static",
            overflow = "visible",
            padding,
            paddingInline,
            paddingBlock,
            margin,
            marginInline,
            marginBlock,
            width,
            height,
            minWidth,
            maxWidth,
            minHeight,
            maxHeight,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const layoutStyle = {
            ...style,
            ...createResponsiveStyleVariables(padding, "--yakad-box-padding"),
            ...createResponsiveStyleVariables(paddingInline, "--yakad-box-padding-inline"),
            ...createResponsiveStyleVariables(paddingBlock, "--yakad-box-padding-block"),
            ...createResponsiveStyleVariables(margin, "--yakad-box-margin"),
            ...createResponsiveStyleVariables(marginInline, "--yakad-box-margin-inline"),
            ...createResponsiveStyleVariables(marginBlock, "--yakad-box-margin-block"),
            ...createResponsiveStyleVariables(width, "--yakad-box-width", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(height, "--yakad-box-height", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(minWidth, "--yakad-box-min-width", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(maxWidth, "--yakad-box-max-width", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(minHeight, "--yakad-box-min-height", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(maxHeight, "--yakad-box-max-height", resolveLayoutCssValue),
        } as React.CSSProperties;

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.root, className)}
                data-display={display}
                data-position={position}
                data-overflow={overflow}
                style={layoutStyle}
            />
        );
    },
);

Box.displayName = "Box";
