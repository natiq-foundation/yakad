"use client";

import { forwardRef, useSyncExternalStore, type HTMLAttributes, type ReactNode } from "react";
import {
    getServerWindowWidthSizeClass,
    readWindowWidthSizeClass,
    selectNavigationSlot,
    subscribeWindowWidthSizeClass,
    type NavigationSlotSize,
} from "./navigation-slot";
import styles from "./NavigationSuite.module.css";

/**
 * Adaptive navigation. Only the active window slot is mounted.
 * The server render mounts the compact slot; hydration then keeps the slot
 * for the current window class. `compact`, `medium`, and `expanded` remain
 * as aliases of `bar`, `rail`, and `drawer` for one major version.
 */
export interface NavigationSuiteProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    /** Navigation bar, shown for the compact window class. */
    bar?: ReactNode;
    /** Navigation rail, shown from the medium window class until a larger slot is set. */
    rail?: ReactNode;
    /** Navigation drawer or wide destinations, shown from the expanded window class. */
    drawer?: ReactNode;
    /** @deprecated Use `bar`. */
    compact?: ReactNode;
    /** @deprecated Use `rail`. */
    medium?: ReactNode;
    /** @deprecated Use `drawer`. */
    expanded?: ReactNode;
    large?: ReactNode;
    extraLarge?: ReactNode;
}

const slotLabel: Record<NavigationSlotSize, string> = {
    compact: "bar",
    medium: "rail",
    expanded: "drawer",
    large: "large",
    extraLarge: "extra-large",
};

const NavigationSuite = forwardRef<HTMLDivElement, NavigationSuiteProps>(
    function NavigationSuite(
        {
            bar,
            rail,
            drawer,
            compact,
            medium,
            expanded,
            large,
            extraLarge,
            className,
            ...props
        },
        ref,
    ) {
        const windowSize = useSyncExternalStore(
            subscribeWindowWidthSizeClass,
            readWindowWidthSizeClass,
            getServerWindowWidthSizeClass,
        );
        const slots = {
            compact: bar ?? compact,
            medium: rail ?? medium,
            expanded: drawer ?? expanded,
            large,
            extraLarge,
        };
        const active = selectNavigationSlot(windowSize, slots);

        return (
            <div
                {...props}
                ref={ref}
                data-slot="navigation-suite"
                data-window-size={windowSize}
                className={[styles.root, className].filter(Boolean).join(" ")}
            >
                {active !== undefined && (
                    <div
                        className={styles.slot}
                        data-window-size={active}
                        data-navigation-slot={slotLabel[active]}
                    >
                        {slots[active]}
                    </div>
                )}
            </div>
        );
    },
);

NavigationSuite.displayName = "NavigationSuite";

export { NavigationSuite };
