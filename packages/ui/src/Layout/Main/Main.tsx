import * as React from "react";
import classNames from "classnames";
import type { FlexAlign, FlexJustify } from "../Flex/Flex";
import styles from "./Main.module.css";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export interface MainProps extends React.ComponentPropsWithoutRef<"main"> {
    align?: FlexAlign;
    justify?: FlexJustify;
    gap?: ResponsiveValue<LayoutSpacingValue>;
}

export const Main = React.forwardRef<HTMLElement, MainProps>(
    function Main(
        {
            align = "stretch",
            justify = "start",
            gap,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const resolvedGap = gap ?? (style?.gap as LayoutSpacingValue | undefined) ?? "none";

        return (
            <main
                {...restProps}
                ref={ref}
                className={classNames(styles.main, className)}
                data-align={align}
                data-justify={justify}
                style={{
                    ...style,
                    gap: undefined,
                    ...createResponsiveStyleVariables(resolvedGap, "--yakad-main-gap"),
                }}
            />
        );
    },
);

Main.displayName = "Main";
