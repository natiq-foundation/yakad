import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { NavigationBar, NavigationBarList } from "../../Navigation/Navigation";
import styles from "./NavigationRail.module.css";

export interface NavigationRailProps extends Omit<ComponentPropsWithoutRef<"aside">, "children"> {
    /** Accessible name for the navigation landmark. */
    label: string;
    /** Optional content above the destinations, commonly a FAB or brand mark. */
    header?: ReactNode;
    /** Optional content below the destinations. */
    footer?: ReactNode;
    /** NavigationBarItem elements. */
    children: ReactNode;
    /** Adaptive rail width preset. */
    size?: "compact" | "standard" | "wide";
    /** Keep labels visible, only show the active label, or visually hide all labels. */
    labelVisibility?: "always" | "selected" | "never";
}

/** Medium-window destinations. Render this in `NavigationSuite`'s `rail` slot. */
const NavigationRail = forwardRef<HTMLElement, NavigationRailProps>(
    ({ label, header, footer, children, size = "standard", labelVisibility = "always", className, ...props }, ref) => (
        <aside
            {...props}
            ref={ref}
            data-size={size}
            className={[styles.rail, className].filter(Boolean).join(" ")}
        >
            <NavigationBar
                orientation="vertical"
                labelVisibility={labelVisibility}
                aria-label={label}
                className={styles.navigation}
            >
                {header && <div className={styles.header}>{header}</div>}
                <NavigationBarList>{children}</NavigationBarList>
                {footer && <div className={styles.footer}>{footer}</div>}
            </NavigationBar>
        </aside>
    )
);

NavigationRail.displayName = "NavigationRail";

export { NavigationRail };
