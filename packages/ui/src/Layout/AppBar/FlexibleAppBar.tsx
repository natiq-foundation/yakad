"use client";

import {
    forwardRef,
    useEffect,
    useState,
    type ComponentPropsWithoutRef,
    type CSSProperties,
    type ReactNode,
} from "react";
import styles from "./FlexibleAppBar.module.css";

export type FlexibleAppBarScrollTarget = Window | HTMLElement;

export interface FlexibleAppBarProps extends Omit<ComponentPropsWithoutRef<"header">, "children" | "title"> {
    headline: ReactNode;
    subtitle?: ReactNode;
    leading?: ReactNode;
    actions?: ReactNode;
    collapsed?: boolean;
    defaultCollapsed?: boolean;
    onCollapsedChange?: (collapsed: boolean) => void;
    trackScroll?: boolean;
    scrollTarget?: FlexibleAppBarScrollTarget | null;
    scrollThreshold?: number;
    expandedHeight?: number;
    collapsedHeight?: number;
    sticky?: boolean;
}

const FlexibleAppBar = forwardRef<HTMLElement, FlexibleAppBarProps>(
    function FlexibleAppBar(
        {
            headline,
            subtitle,
            leading,
            actions,
            collapsed,
            defaultCollapsed = false,
            onCollapsedChange,
            trackScroll = false,
            scrollTarget,
            scrollThreshold = 48,
            expandedHeight = 152,
            collapsedHeight = 64,
            sticky = false,
            className,
            ...props
        },
        ref,
    ) {
        const [internalCollapsed, setInternalCollapsed] = useState(defaultCollapsed);
        const isCollapsed = collapsed ?? internalCollapsed;

        useEffect(() => {
            if (!trackScroll || typeof window === "undefined") return;
            const target = scrollTarget ?? window;
            const threshold = Number.isFinite(scrollThreshold) ? Math.max(0, scrollThreshold) : 48;
            const update = () => {
                const position = target === window
                    ? (target as Window).scrollY
                    : (target as HTMLElement).scrollTop;
                const nextCollapsed = position > threshold;
                const currentCollapsed = collapsed ?? internalCollapsed;
                if (nextCollapsed !== currentCollapsed) {
                    if (collapsed === undefined) setInternalCollapsed(nextCollapsed);
                    onCollapsedChange?.(nextCollapsed);
                }
            };
            update();
            target.addEventListener("scroll", update, { passive: true });
            return () => target.removeEventListener("scroll", update);
        }, [trackScroll, scrollTarget, scrollThreshold, collapsed, internalCollapsed, onCollapsedChange]);

        const safeCollapsedHeight = Math.max(48, Number.isFinite(collapsedHeight) ? collapsedHeight : 64);
        const safeExpandedHeight = Math.max(safeCollapsedHeight, Number.isFinite(expandedHeight) ? expandedHeight : 152);
        const style = {
            "--yakad-flexible-app-bar-expanded-height": `${safeExpandedHeight}px`,
            "--yakad-flexible-app-bar-collapsed-height": `${safeCollapsedHeight}px`,
        } as CSSProperties;

        return (
            <header
                {...props}
                ref={ref}
                style={{ ...style, ...props.style }}
                data-slot="flexible-app-bar"
                data-collapsed={isCollapsed ? "true" : "false"}
                data-sticky={sticky ? "true" : "false"}
                className={[styles.root, className].filter(Boolean).join(" ")}
            >
                <div className={styles.topRow}>
                    <div className={styles.leading}>{leading}</div>
                    <div className={styles.actions}>{actions}</div>
                </div>
                <div className={styles.heading}>
                    <div className={styles.headline}>{headline}</div>
                    {subtitle && <div className={styles.subtitle}>{subtitle}</div>}
                </div>
            </header>
        );
    },
);

FlexibleAppBar.displayName = "FlexibleAppBar";

export { FlexibleAppBar };
