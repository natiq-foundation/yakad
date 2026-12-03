import { forwardRef, type ComponentPropsWithoutRef, type ReactNode } from "react";
import styles from "./PageShell.module.css";

export interface PageShellProps extends Omit<ComponentPropsWithoutRef<"div">, "children"> {
    header?: ReactNode;
    navigation?: ReactNode;
    navigationPlacement?: "start" | "end";
    footer?: ReactNode;
    children: ReactNode;
    mainProps?: Omit<ComponentPropsWithoutRef<"main">, "children">;
}

const PageShell = forwardRef<HTMLDivElement, PageShellProps>(
    (
        {
            header,
            navigation,
            navigationPlacement = "start",
            footer,
            children,
            mainProps,
            className,
            ...rootProps
        },
        ref
    ) => (
        <div
            {...rootProps}
            ref={ref}
            data-has-navigation={navigation ? "true" : "false"}
            data-navigation-placement={navigationPlacement}
            data-has-header={header ? "true" : "false"}
            data-has-footer={footer ? "true" : "false"}
            className={[styles.shell, className].filter(Boolean).join(" ")}
        >
            {header && <div className={styles.header}>{header}</div>}
            {navigation && <aside className={styles.navigation}>{navigation}</aside>}
            <main
                {...mainProps}
                className={[styles.main, mainProps?.className].filter(Boolean).join(" ")}
            >
                {children}
            </main>
            {footer && <div className={styles.footer}>{footer}</div>}
        </div>
    )
);

PageShell.displayName = "PageShell";

export { PageShell };
