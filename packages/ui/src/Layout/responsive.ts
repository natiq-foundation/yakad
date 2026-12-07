import type { CSSProperties } from "react";
import type { WindowWidthSizeClass } from "../Theme/layout/window-size-class";
import { spacingTokens, type YakadSpacing } from "../Types/spacing";

/** A value that can be overridden at Material adaptive window-width classes. */
export type ResponsiveValue<T> = T | Partial<Record<WindowWidthSizeClass, T>>;

export type LayoutCssValue = string | number;
export type LayoutSpacingValue = YakadSpacing | LayoutCssValue;

export const windowWidthClassOrder: readonly WindowWidthSizeClass[] = [
    "compact",
    "medium",
    "expanded",
    "large",
    "extraLarge",
];

export function isResponsiveMap<T>(
    value: ResponsiveValue<T>,
): value is Partial<Record<WindowWidthSizeClass, T>> {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Converts spacing aliases and numeric CSS lengths into valid CSS values. */
export function resolveLayoutCssValue(value: LayoutSpacingValue): string {
    if (typeof value === "string" && Object.prototype.hasOwnProperty.call(spacingTokens, value)) {
        return spacingTokens[value as YakadSpacing];
    }

    if (typeof value === "number") {
        return value === 0 ? "0" : `${value}px`;
    }

    return value;
}

/** Creates inline custom properties consumed by the layout CSS media queries. */
export function createResponsiveStyleVariables<T extends LayoutCssValue>(
    value: ResponsiveValue<T> | undefined,
    variable: `--${string}`,
    transform: (item: T) => string = resolveLayoutCssValue,
): CSSProperties {
    if (value === undefined) return {};

    const variables: Record<string, string> = {};

    if (isResponsiveMap(value)) {
        for (const size of windowWidthClassOrder) {
            const item = value[size];
            if (item !== undefined) {
                const cssSize = size === "extraLarge" ? "extra-large" : size;
                variables[`${variable}-${cssSize}`] = transform(item);
            }
        }
    } else {
        variables[variable] = transform(value);
    }

    return variables as CSSProperties;
}

export function normalizeGridCount(value: number): number {
    if (!Number.isFinite(value) || value < 1) {
        throw new RangeError("Grid columns must be a finite number greater than or equal to 1");
    }

    return Math.max(1, Math.min(24, Math.floor(value)));
}
