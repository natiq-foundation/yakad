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

export interface FlexProps extends React.ComponentProps<"div"> {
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

interface FlexBoxProps extends FlexProps {
    direction: "row" | "column";
}

function FlexBox({
    direction,
    align = "stretch",
    justify = "start",
    gap = "medium",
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
}: FlexBoxProps) {
    return (
        <div
            {...restProps}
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
                ...createResponsiveStyleVariables(gap, "--yakad-flex-gap"),
                ...createResponsiveStyleVariables(rowGap, "--yakad-flex-row-gap"),
                ...createResponsiveStyleVariables(columnGap, "--yakad-flex-column-gap"),
                flexGrow: grow ?? style?.flexGrow,
                flexShrink: shrink ?? style?.flexShrink,
                flexBasis: basis ?? style?.flexBasis,
            }}
        />
    );
}

export function Row(props: FlexProps) {
    return <FlexBox {...props} direction="row" />;
}

export function Stack(props: FlexProps) {
    return <FlexBox {...props} direction="column" />;
}
