"use client";

import {
    forwardRef,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import styles from "../ActionControls.module.css";

const toolbarVariants = cva(styles.toolbar, {
    variants: {
        variant: {
            standard: null,
            floating: styles.floating,
            docked: styles.docked,
        },
    },
    defaultVariants: {
        variant: "standard",
    },
});

export type ToolbarOrientation = "horizontal" | "vertical";
export type ToolbarVariant = "standard" | "floating" | "docked";

export interface ToolbarProps extends Omit<HTMLAttributes<HTMLDivElement>, "onKeyDown"> {
    label: string;
    orientation?: ToolbarOrientation;
    variant?: ToolbarVariant;
    onKeyDown?: HTMLAttributes<HTMLDivElement>["onKeyDown"];
}

const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(
    function Toolbar(
        {
            label,
            orientation = "horizontal",
            variant = "standard",
            className,
            children,
            onKeyDown,
            ...props
        },
        ref,
    ) {
        const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
            onKeyDown?.(event);
            if (event.defaultPrevented) return;

            const isRtl = orientation === "horizontal"
                && event.currentTarget.ownerDocument.defaultView?.getComputedStyle(event.currentTarget).direction === "rtl";
            const previousKey = orientation === "horizontal"
                ? (isRtl ? "ArrowRight" : "ArrowLeft")
                : "ArrowUp";
            const nextKey = orientation === "horizontal"
                ? (isRtl ? "ArrowLeft" : "ArrowRight")
                : "ArrowDown";
            if (![previousKey, nextKey, "Home", "End"].includes(event.key)) return;

            const items = Array.from(
                event.currentTarget.querySelectorAll<HTMLElement>(
                    '[data-toolbar-item]:not([disabled]):not([aria-disabled="true"])',
                ),
            );
            if (!items.length) return;

            const currentIndex = items.indexOf(document.activeElement as HTMLElement);
            let nextIndex = currentIndex;
            if (event.key === "Home") nextIndex = 0;
            else if (event.key === "End") nextIndex = items.length - 1;
            else if (event.key === previousKey) nextIndex = currentIndex <= 0 ? items.length - 1 : currentIndex - 1;
            else if (event.key === nextKey) nextIndex = currentIndex < 0 || currentIndex === items.length - 1 ? 0 : currentIndex + 1;

            event.preventDefault();
            items[nextIndex]?.focus();
        };

        return (
            <div
                {...props}
                ref={ref}
                role="toolbar"
                aria-label={label}
                aria-orientation={orientation}
                data-slot="toolbar"
                data-orientation={orientation}
                onKeyDown={handleKeyDown}
                className={toolbarVariants({ variant, className })}
            >
                {children}
            </div>
        );
    },
);

Toolbar.displayName = "Toolbar";

export interface ToolbarButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    iconOnly?: boolean;
}

const ToolbarButton = forwardRef<HTMLButtonElement, ToolbarButtonProps>(
    function ToolbarButton({ className, iconOnly = false, type = "button", ...props }, ref) {
        return (
            <button
                {...props}
                ref={ref}
                type={type}
                data-toolbar-item=""
                data-yakad-state=""
                data-icon-only={iconOnly ? "true" : "false"}
                className={[styles.toolbarButton, className].filter(Boolean).join(" ")}
            />
        );
    },
);

ToolbarButton.displayName = "ToolbarButton";

export interface ToolbarGroupProps extends HTMLAttributes<HTMLDivElement> {
    children: ReactNode;
}

const ToolbarGroup = forwardRef<HTMLDivElement, ToolbarGroupProps>(
    function ToolbarGroup({ className, ...props }, ref) {
        return (
            <div
                {...props}
                ref={ref}
                role="group"
                data-slot="toolbar-group"
                className={[styles.toolbarGroup, className].filter(Boolean).join(" ")}
            />
        );
    },
);

ToolbarGroup.displayName = "ToolbarGroup";

const FloatingToolbar = forwardRef<HTMLDivElement, Omit<ToolbarProps, "variant">>(
    function FloatingToolbar(props, ref) {
        return <Toolbar {...props} ref={ref} variant="floating" />;
    },
);
FloatingToolbar.displayName = "FloatingToolbar";

const DockedToolbar = forwardRef<HTMLDivElement, Omit<ToolbarProps, "variant">>(
    function DockedToolbar(props, ref) {
        return <Toolbar {...props} ref={ref} variant="docked" />;
    },
);
DockedToolbar.displayName = "DockedToolbar";

export { Toolbar, ToolbarButton, ToolbarGroup, FloatingToolbar, DockedToolbar };
