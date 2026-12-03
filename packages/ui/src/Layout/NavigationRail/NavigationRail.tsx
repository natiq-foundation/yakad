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
}

const NavigationRail = forwardRef<HTMLElement, NavigationRailProps>(
    ({ label, header, footer, children, className, ...props }, ref) => (
        <aside
            {...props}
            ref={ref}
            className={[styles.rail, className].filter(Boolean).join(" ")}
        >
            <NavigationBar
                orientation="vertical"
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
