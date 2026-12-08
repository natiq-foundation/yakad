import * as React from "react";
import classNames from "classnames";
import styles from "./Flex.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export type FlexAlign =
    | "start"
    | "center"
    | "end"
    | "stretch"
    | "baseline";

export type FlexJustify =
    | "start"
    | "center"
    | "end"
    | "between"
    | "around"
    | "evenly";

export type FlexDirection = "row" | "column";

export interface FlexProps extends React.ComponentPropsWithoutRef<"div"> {
    align?: FlexAlign;
    justify?: FlexJustify;
    gap?: ResponsiveValue<LayoutSpacingValue>;
    rowGap?: ResponsiveValue<LayoutSpacingValue>;
    columnGap?: ResponsiveValue<LayoutSpacingValue>;
    wrap?: boolean;
    inline?: boolean;
    grow?: React.CSSProperties["flexGrow"];
    shrink?: React.CSSProperties["flexShrink"];
    basis?: React.CSSProperties["flexBasis"];
}

export interface FlexComponentProps extends FlexProps {
    direction?: FlexDirection;
}

interface FlexBoxProps extends FlexProps {
    direction: FlexDirection;
}

const FlexBox = React.forwardRef<HTMLDivElement, FlexBoxProps>(
    function FlexBox(
        {
            direction,
            align = "stretch",
            justify = "start",
            gap,
            rowGap,
            columnGap,
            wrap = false,
            inline = false,
            grow,
            shrink,
            basis,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const resolvedGap = gap ?? (style?.gap as LayoutSpacingValue | undefined) ?? "medium";

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.flex, className)}
                data-direction={direction}
                data-align={align}
                data-justify={justify}
                data-wrap={wrap}
                data-inline={inline}
                style={{
                    ...style,
                    gap: undefined,
                    rowGap: rowGap === undefined ? style?.rowGap : undefined,
                    columnGap: columnGap === undefined ? style?.columnGap : undefined,
                    ...createResponsiveStyleVariables(resolvedGap, "--yakad-flex-gap"),
                    ...createResponsiveStyleVariables(rowGap, "--yakad-flex-row-gap"),
                    ...createResponsiveStyleVariables(columnGap, "--yakad-flex-column-gap"),
                    flexGrow: grow ?? style?.flexGrow,
                    flexShrink: shrink ?? style?.flexShrink,
                    flexBasis: basis ?? style?.flexBasis,
                }}
            />
        );
    },
);

FlexBox.displayName = "FlexBox";

/** General-purpose flex layout. Prefer Row, Column, Stack, or Inline for intent. */
export const Flex = React.forwardRef<HTMLDivElement, FlexComponentProps>(
    ({ direction = "row", ...props }, ref) => (
        <FlexBox {...props} direction={direction} ref={ref} />
    ),
);
Flex.displayName = "Flex";

export const Row = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <FlexBox {...props} direction="row" ref={ref} />,
);
Row.displayName = "Row";

export const Column = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <FlexBox {...props} direction="column" ref={ref} />,
);
Column.displayName = "Column";

/** Backwards-compatible vertical layout alias. */
export const Stack = React.forwardRef<HTMLDivElement, FlexProps>(
    (props, ref) => <FlexBox {...props} direction="column" ref={ref} />,
);
Stack.displayName = "Stack";

/** Inline row with wrapping and centered cross-axis alignment by default. */
export const Inline = React.forwardRef<HTMLDivElement, FlexProps>(
    ({ inline = true, wrap = true, align = "center", ...props }, ref) => (
        <FlexBox
            {...props}
            direction="row"
            inline={inline}
            wrap={wrap}
            align={align}
            ref={ref}
        />
    ),
);
Inline.displayName = "Inline";
