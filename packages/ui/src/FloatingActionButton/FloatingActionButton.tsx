"use client";

import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import styles from "../ActionControls.module.css";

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
                data-variant={variant}
                data-size={size}
                className={[styles.fab, className].filter(Boolean).join(" ")}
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
                data-variant={variant}
                data-size={size}
                className={[styles.extendedFab, className].filter(Boolean).join(" ")}
            >
                {icon && <span className={styles.fabIcon} aria-hidden="true">{icon}</span>}
                <span>{children}</span>
            </button>
        );
    },
);

ExtendedFloatingActionButton.displayName = "ExtendedFloatingActionButton";

export { FloatingActionButton, ExtendedFloatingActionButton };
