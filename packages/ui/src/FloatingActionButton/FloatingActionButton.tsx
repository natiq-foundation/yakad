"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cva } from "class-variance-authority";
import styles from "../ActionControls.module.css";

const fabVariants = cva(styles.fab, {
    variants: {
        variant: {
            primary: styles.primary,
            surface: styles.surface,
            secondary: styles.secondary,
            tertiary: styles.tertiary,
        },
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
    },
    defaultVariants: {
        variant: "primary",
        size: "medium",
    },
});

const extendedFabVariants = cva(styles.extendedFab, {
    variants: {
        variant: {
            primary: styles.primary,
            surface: styles.surface,
            secondary: styles.secondary,
            tertiary: styles.tertiary,
        },
        size: {
            medium: null,
            large: styles.large,
        },
    },
    defaultVariants: {
        variant: "primary",
        size: "medium",
    },
});

export type FloatingActionButtonVariant = "primary" | "surface" | "secondary" | "tertiary";
export type FloatingActionButtonSize = "small" | "medium" | "large";

export interface FloatingActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "size"> {
    "aria-label": string;
    variant?: FloatingActionButtonVariant;
    size?: FloatingActionButtonSize;
}

const FloatingActionButton = forwardRef<HTMLButtonElement, FloatingActionButtonProps>(
    function FloatingActionButton(
        {
            variant = "primary",
            size = "medium",
            className,
            children,
            type = "button",
            ...props
        },
        ref,
    ) {
        return (
            <button
                {...props}
                ref={ref}
                type={type}
                data-slot="floating-action-button"
                className={fabVariants({ variant, size, className })}
            >
                <span className={styles.fabIcon} aria-hidden="true">{children}</span>
            </button>
        );
    },
);

FloatingActionButton.displayName = "FloatingActionButton";

export interface ExtendedFloatingActionButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "color" | "children"> {
    children: ReactNode;
    icon?: ReactNode;
    variant?: FloatingActionButtonVariant;
    size?: Exclude<FloatingActionButtonSize, "small">;
}

const ExtendedFloatingActionButton = forwardRef<HTMLButtonElement, ExtendedFloatingActionButtonProps>(
    function ExtendedFloatingActionButton(
        {
            variant = "primary",
            size = "medium",
            icon,
            className,
            children,
            type = "button",
            ...props
        },
        ref,
    ) {
        return (
            <button
                {...props}
                ref={ref}
                type={type}
                data-slot="extended-floating-action-button"
                className={extendedFabVariants({ variant, size, className })}
            >
                {icon && <span className={styles.fabIcon} aria-hidden="true">{icon}</span>}
                <span>{children}</span>
            </button>
        );
    },
);

ExtendedFloatingActionButton.displayName = "ExtendedFloatingActionButton";

export { FloatingActionButton, ExtendedFloatingActionButton };
