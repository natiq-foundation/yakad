import * as React from "react";
import classNames from "classnames";
import styles from "./Grid.module.css";
import {
    createResponsiveStyleVariables,
    normalizeGridCount,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../responsive";

export interface GridProps extends React.ComponentPropsWithoutRef<"div"> {
    /** Column count at each adaptive window width. Defaults to 4 / 8 / 12 / 12 / 12. */
    columns?: ResponsiveValue<number>;
    gap?: ResponsiveValue<LayoutSpacingValue>;
    rowGap?: ResponsiveValue<LayoutSpacingValue>;
    columnGap?: ResponsiveValue<LayoutSpacingValue>;
    /** Enables an auto-fit grid using minColumnWidth instead of explicit columns. */
    minColumnWidth?: React.CSSProperties["minWidth"];
}

export const Grid = React.forwardRef<HTMLDivElement, GridProps>(
    function Grid(
        {
            columns,
            gap,
            rowGap,
            columnGap,
            minColumnWidth,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const resolvedGap = gap ?? (style?.gap as LayoutSpacingValue | undefined) ?? "medium";
        const gridStyle = {
            ...style,
            gap: undefined,
            rowGap: rowGap === undefined ? style?.rowGap : undefined,
            columnGap: columnGap === undefined ? style?.columnGap : undefined,
            ...createResponsiveStyleVariables(columns, "--yakad-grid-columns", (value) => String(normalizeGridCount(value))),
            ...createResponsiveStyleVariables(resolvedGap, "--yakad-grid-gap"),
            ...createResponsiveStyleVariables(rowGap, "--yakad-grid-row-gap"),
            ...createResponsiveStyleVariables(columnGap, "--yakad-grid-column-gap"),
            ...(minColumnWidth !== undefined
                ? { "--yakad-grid-min-column-width": typeof minColumnWidth === "number" ? `${minColumnWidth}px` : minColumnWidth }
                : {}),
        } as React.CSSProperties;

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.grid, className)}
                data-auto-fit={minColumnWidth !== undefined}
                style={gridStyle}
            />
        );
    },
);

Grid.displayName = "Grid";

export interface GridItemSpan {
    compact?: number;
    medium?: number;
    expanded?: number;
    large?: number;
    extraLarge?: number;
}

export interface GridItemProps extends React.ComponentPropsWithoutRef<"div"> {
    span?: number | GridItemSpan;
}

const gridColumnCounts = {
    compact: 4,
    medium: 8,
    expanded: 12,
    large: 12,
    extraLarge: 12,
} as const;

function normalizeSpan(value: number, maximum: number): number {
    if (!Number.isFinite(value)) return maximum;
    return Math.min(maximum, Math.max(1, Math.floor(value)));
}

export const GridItem = React.forwardRef<HTMLDivElement, GridItemProps>(
    function GridItem(
        {
            span,
            className,
            style,
            ...restProps
        },
        ref,
    ) {
        const spanStyle: Record<string, number> = {};

        if (typeof span === "number") {
            for (const [size, maximum] of Object.entries(gridColumnCounts)) {
                const cssSize = size === "extraLarge" ? "extra-large" : size;
                spanStyle[`--yakad-grid-span-${cssSize}`] = normalizeSpan(span, maximum);
            }
        } else if (span) {
            for (const [size, value] of Object.entries(span)) {
                if (value !== undefined) {
                    const cssSize = size === "extraLarge" ? "extra-large" : size;
                    spanStyle[`--yakad-grid-span-${cssSize}`] = normalizeSpan(
                        value,
                        gridColumnCounts[size as keyof typeof gridColumnCounts],
                    );
                }
            }
        }

        return (
            <div
                {...restProps}
                ref={ref}
                className={classNames(styles.gridItem, className)}
                data-has-span={span !== undefined}
                style={{ ...style, ...spanStyle } as React.CSSProperties}
            />
        );
    },
);

GridItem.displayName = "GridItem";
