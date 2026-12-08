import * as React from "react";
import classNames from "classnames";
import styles from "./Spacer.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export type SpacerAxis = "horizontal" | "vertical";

export interface SpacerProps extends Omit<React.ComponentPropsWithoutRef<"span">, "children"> {
    axis?: SpacerAxis;
    /** Fixed spacer size. Omit to let the spacer consume available flex space. */
    size?: ResponsiveValue<LayoutSpacingValue>;
    /** Flex grow factor used when size is omitted. Defaults to 1. */
    grow?: number;
}

export const Spacer = React.forwardRef<HTMLSpanElement, SpacerProps>(
    function Spacer(
        {
            axis = "horizontal",
            size,
            grow = 1,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const spacerStyle = {
            ...style,
            ...createResponsiveStyleVariables(size, "--yakad-spacer-size"),
            "--yakad-spacer-grow": Number.isFinite(grow) ? Math.max(0, grow) : 1,
        } as React.CSSProperties;

        return (
            <span
                {...restProps}
                ref={ref}
                aria-hidden="true"
                role="presentation"
                className={classNames(styles.root, className)}
                data-axis={axis}
                data-fixed-size={size !== undefined}
                style={spacerStyle}
            />
        );
    },
);

Spacer.displayName = "Spacer";
