import {
    forwardRef,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import styles from "./Badge.module.css";

const badgeVariants = cva(styles.badge, {
    variants: {
        variant: {
            small: styles.small,
            large: null,
        },
        tone: {
            error: null,
            primary: styles.primary,
            secondary: styles.secondary,
            tertiary: styles.tertiary,
        },
        overlap: {
            true: null,
            false: styles.noOverlap,
        },
    },
    defaultVariants: {
        variant: "large",
        tone: "error",
        overlap: true,
    },
});

export type BadgeVariant = "small" | "large";
export type BadgeTone = "error" | "primary" | "secondary" | "tertiary";

export interface BadgeProps extends Omit<HTMLAttributes<HTMLSpanElement>, "color"> {
    children?: ReactNode;
    value?: number | string;
    max?: number;
    variant?: BadgeVariant;
    tone?: BadgeTone;
    dot?: boolean;
    invisible?: boolean;
    showZero?: boolean;
    overlap?: boolean;
    label?: string;
}

const Badge = forwardRef<HTMLSpanElement, BadgeProps>(
    function Badge(
        {
            children,
            value,
            max = 99,
            variant = "large",
            tone = "error",
            dot = false,
            invisible = false,
            showZero = false,
            overlap = true,
            label,
            className,
            ...props
        },
        ref,
    ) {
        const hasValue = value !== undefined && value !== null;
        const isZero = value === 0 || value === "0";
        const hidden = invisible || (!dot && !hasValue) || (hasValue && isZero && !showZero);
        const displayValue = typeof value === "number" && value > max ? `${max}+` : value;
        const accessibleLabel = label ?? (dot ? "Notification" : hasValue ? `${value} notifications` : undefined);
        const shouldOverlap = overlap && Boolean(children);

        return (
            <span
                {...props}
                ref={ref}
                className={[styles.root, className].filter(Boolean).join(" ")}
                data-slot="badge-root"
            >
                {children}
                {!hidden ? (
                    <span
                        className={badgeVariants({
                            variant: dot ? "small" : variant,
                            tone,
                            overlap: shouldOverlap,
                        })}
                        aria-label={accessibleLabel}
                        aria-hidden={accessibleLabel ? undefined : true}
                        data-slot="badge"
                    >
                        {dot ? null : displayValue}
                    </span>
                ) : null}
            </span>
        );
    },
);

Badge.displayName = "Badge";
export { Badge };
