import type { HTMLAttributes } from "react";
import styles from "./LoadingIndicator.module.css";

export interface LoadingIndicatorProps extends HTMLAttributes<HTMLSpanElement> {
    label?: string;
    size?: "small" | "medium" | "large";
    variant?: "circular" | "dots";
}

export function LoadingIndicator({
    label = "Loading",
    size = "medium",
    variant = "circular",
    className,
    ...props
}: LoadingIndicatorProps) {
    return (
        <span
            {...props}
            className={[styles.root, className].filter(Boolean).join(" ")}
            data-size={size}
            data-variant={variant}
            role="status"
            aria-label={label}
            data-slot="loading-indicator"
        >
            {variant === "dots" ? (
                <span className={styles.dots} aria-hidden="true">
                    <span /><span /><span />
                </span>
            ) : (
                <svg className={styles.spinner} viewBox="0 0 40 40" aria-hidden="true">
                    <circle cx="20" cy="20" r="16" />
                </svg>
            )}
        </span>
    );
}
