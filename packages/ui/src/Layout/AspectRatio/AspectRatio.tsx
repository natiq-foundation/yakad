import * as React from "react";
import classNames from "classnames";
import styles from "./AspectRatio.module.css";
import { createResponsiveStyleVariables, type ResponsiveValue } from "../responsive";

export type AspectRatioPreset = "square" | "landscape" | "portrait" | "wide" | "cinema";
export type AspectRatioFit = "cover" | "contain";

const presetRatios: Record<AspectRatioPreset, number> = {
    square: 1,
    landscape: 4 / 3,
    portrait: 3 / 4,
    wide: 16 / 9,
    cinema: 21 / 9,
};

export interface AspectRatioProps extends React.ComponentPropsWithoutRef<"div"> {
    /** Numeric width / height ratio or a named preset. Supports adaptive window maps. */
    ratio?: ResponsiveValue<number | AspectRatioPreset>;
    /** Object-fit applied to direct media children. */
    fit?: AspectRatioFit;
}

function resolveRatio(value: number | AspectRatioPreset): string {
    if (typeof value === "number") {
        return String(Number.isFinite(value) && value > 0 ? value : presetRatios.wide);
    }
    return String(presetRatios[value]);
}

export const AspectRatio = React.forwardRef<HTMLDivElement, AspectRatioProps>(
    function AspectRatio(
        {
            ratio,
            fit = "cover",
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const ratioStyle = createResponsiveStyleVariables(
            ratio,
            "--yakad-aspect-ratio",
            resolveRatio,
        );

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.root, className)}
                data-fit={fit}
                style={{ ...style, ...ratioStyle }}
            />
        );
    },
);

AspectRatio.displayName = "AspectRatio";
