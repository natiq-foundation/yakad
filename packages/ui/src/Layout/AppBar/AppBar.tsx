"use client";

import {
    forwardRef,
    useEffect,
    useState,
    type ComponentPropsWithoutRef,
    type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./AppBar.module.css";

const appBarVariants = cva(styles.root, {
    variants: {
        variant: {
            small: styles.small,
            centerAligned: styles.centerAligned,
            medium: styles.medium,
            large: styles.large,
        },
        scrolled: {
            true: styles.scrolled,
            false: null,
        },
    },
    defaultVariants: {
        variant: "small",
        scrolled: false,
    },
});

export type AppBarScrollTarget = Window | HTMLElement;

export type AppBarProps = Omit<
    ComponentPropsWithoutRef<"header">,
    "children"
> &
    VariantProps<typeof appBarVariants> & {
        headline: ReactNode;
        leading?: ReactNode;
        actions?: ReactNode;
        /** Track scroll position on the window or a scrollable element. */
        trackScroll?: boolean;
        /** Scroll source. Defaults to the window when trackScroll is enabled. */
        scrollTarget?: AppBarScrollTarget | null;
        /** Number of pixels that must be scrolled before the elevated state appears. */
        scrollThreshold?: number;
    };

const AppBar = forwardRef<HTMLElement, AppBarProps>(
    (
        {
            variant = "small",
            scrolled,
            headline,
            leading,
            actions,
            trackScroll = false,
            scrollTarget,
            scrollThreshold = 0,
            className,
            ...headerProps
        },
        ref
    ) => {
        const [trackedScroll, setTrackedScroll] = useState(false);
        const currentVariant = variant ?? "small";
        const isExpanded =
            currentVariant === "medium" || currentVariant === "large";
        const isScrolled = scrolled ?? (trackScroll && trackedScroll);

        useEffect(() => {
            if (!trackScroll || typeof window === "undefined") return;

            const target = scrollTarget ?? window;
            const updateScrollState = () => {
                const scrollTop =
                    target === window
                        ? (target as Window).scrollY
                        : (target as HTMLElement).scrollTop;
                const threshold = Number.isFinite(scrollThreshold)
                    ? Math.max(0, scrollThreshold)
                    : 0;
                setTrackedScroll(scrollTop > threshold);
            };

            updateScrollState();
            target.addEventListener("scroll", updateScrollState, { passive: true });
            return () => {
                target.removeEventListener("scroll", updateScrollState);
            };
        }, [trackScroll, scrollTarget, scrollThreshold]);

        return (
            <header
                ref={ref}
                data-scrolled={isScrolled ? "true" : "false"}
                className={[
                    appBarVariants({
                        variant: currentVariant,
                        scrolled: isScrolled,
                    }),
                    className,
                ]
                    .filter(Boolean)
                    .join(" ")}
                {...headerProps}
            >
                <div className={styles.topRow}>
                    <div className={styles.leading}>{leading}</div>

                    {!isExpanded && (
                        <div className={styles.headline}>
                            {headline}
                        </div>
                    )}

                    <div className={styles.actions}>{actions}</div>
                </div>

                {isExpanded && (
                    <div className={styles.headline}>
                        {headline}
                    </div>
                )}
            </header>
        );
    }
);

AppBar.displayName = "AppBar";

export { AppBar, appBarVariants };
