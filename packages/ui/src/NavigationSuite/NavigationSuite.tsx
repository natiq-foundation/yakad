import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import styles from "./NavigationSuite.module.css";

export interface NavigationSuiteProps extends Omit<HTMLAttributes<HTMLDivElement>, "children"> {
    compact: ReactNode;
    medium?: ReactNode;
    expanded?: ReactNode;
    large?: ReactNode;
    extraLarge?: ReactNode;
}

const NavigationSuite = forwardRef<HTMLDivElement, NavigationSuiteProps>(
    function NavigationSuite(
        { compact, medium, expanded, large, extraLarge, className, ...props },
        ref,
    ) {
        return (
            <div
                {...props}
                ref={ref}
                data-slot="navigation-suite"
                data-has-medium={medium !== undefined ? "true" : "false"}
                data-has-expanded={expanded !== undefined ? "true" : "false"}
                data-has-large={large !== undefined ? "true" : "false"}
                data-has-extra-large={extraLarge !== undefined ? "true" : "false"}
                className={[styles.root, className].filter(Boolean).join(" ")}
            >
                {compact !== undefined && <div className={styles.compact} data-window-size="compact">{compact}</div>}
                {medium !== undefined && <div className={styles.medium} data-window-size="medium">{medium}</div>}
                {expanded !== undefined && <div className={styles.expanded} data-window-size="expanded">{expanded}</div>}
                {large !== undefined && <div className={styles.large} data-window-size="large">{large}</div>}
                {extraLarge !== undefined && <div className={styles.extraLarge} data-window-size="extra-large">{extraLarge}</div>}
            </div>
        );
    },
);

NavigationSuite.displayName = "NavigationSuite";

export { NavigationSuite };
