import * as React from "react";
import classNames from "classnames";
import styles from "./Center.module.css";
import {
    createResponsiveStyleVariables,
    resolveLayoutCssValue,
    type LayoutCssValue,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export type CenterAxis = "both" | "horizontal" | "vertical";

export interface CenterProps extends React.ComponentPropsWithoutRef<"div"> {
    axis?: CenterAxis;
    inline?: boolean;
    gap?: ResponsiveValue<LayoutSpacingValue>;
    minWidth?: ResponsiveValue<LayoutCssValue>;
    minHeight?: ResponsiveValue<LayoutCssValue>;
}

export const Center = React.forwardRef<HTMLDivElement, CenterProps>(
    function Center(
        {
            axis = "both",
            inline = false,
            gap = "none",
            minWidth,
            minHeight,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const centerStyle = {
            ...style,
            ...createResponsiveStyleVariables(gap, "--yakad-center-gap"),
            ...createResponsiveStyleVariables(minWidth, "--yakad-center-min-width", resolveLayoutCssValue),
            ...createResponsiveStyleVariables(minHeight, "--yakad-center-min-height", resolveLayoutCssValue),
        } as React.CSSProperties;

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.root, className)}
                data-axis={axis}
                data-inline={inline}
                style={centerStyle}
            />
        );
    },
);

Center.displayName = "Center";
