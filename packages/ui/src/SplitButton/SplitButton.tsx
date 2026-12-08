"use client";

import { forwardRef, type ReactNode } from "react";
import { Button } from "../Button/Button";
import { Menu, MenuContent, MenuTrigger } from "../Menu/Menu";
import styles from "../ActionControls.module.css";

export interface SplitButtonProps {
    children: ReactNode;
    menuItems: ReactNode;
    menuLabel: string;
    onAction?: () => void;
    variant?: "filled" | "tonal" | "elevated" | "outlined" | "text";
    size?: "small" | "medium" | "large";
    disabled?: boolean;
    open?: boolean;
    defaultOpen?: boolean;
    onOpenChange?: (open: boolean) => void;
    "aria-label"?: string;
}

const SplitButton = forwardRef<HTMLElement, SplitButtonProps>(
    function SplitButton(
        {
            children,
            menuItems,
            menuLabel,
            onAction,
            variant = "filled",
            size = "medium",
            disabled = false,
            open,
            defaultOpen,
            onOpenChange,
            "aria-label": actionLabel,
        },
        ref,
    ) {
        return (
            <div className={styles.splitButton} data-slot="split-button" data-variant={variant} data-size={size}>
                <Button
                    ref={ref}
                    variant={variant}
                    size={size}
                    disabled={disabled}
                    aria-label={actionLabel}
                    className={styles.splitActionButton}
                    onClick={onAction}
                >
                    {children}
                </Button>
                <Menu open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
                    <MenuTrigger asChild>
                        <button
                            type="button"
                            className={styles.splitMenuTrigger}
                            aria-label={menuLabel}
                            disabled={disabled}
                        >
                            <span aria-hidden="true">⌄</span>
                        </button>
                    </MenuTrigger>
                    <MenuContent align="end" sideOffset={8}>
                        {menuItems}
                    </MenuContent>
                </Menu>
            </div>
        );
    },
);

SplitButton.displayName = "SplitButton";

export { SplitButton };
