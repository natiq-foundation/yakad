import * as React from "react";
import classNames from "classnames";
import type { FlexAlign, FlexJustify } from "../Flex/Flex";
import styles from "./Main.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export interface MainProps extends React.ComponentProps<"main"> {
    align?: FlexAlign;
    justify?: FlexJustify;
    gap?: ResponsiveValue<LayoutSpacingValue>;
}

export function Main({
    align = "stretch",
    justify = "start",
    gap = "none",
    className,
    style,
    ...restProps
}: MainProps) {
    return (
        <main
            {...restProps}
            className={classNames(styles.main, className)}
            data-align={align}
            data-justify={justify}
            style={{
                ...style,
                gap: undefined,
                ...createResponsiveStyleVariables(gap, "--yakad-main-gap"),
            }}
        />
    );
}
