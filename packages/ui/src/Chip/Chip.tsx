"use client";

import {
    forwardRef,
    useState,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import styles from "../FormControls.module.css";

const chipVariants = cva(styles.chip, {
    variants: {
        variant: {
            assist: styles.assist,
            filter: null,
            input: styles.input,
            suggestion: styles.suggestion,
        },
    },
    defaultVariants: {
        variant: "assist",
    },
});

export type ChipVariant = "assist" | "filter" | "input" | "suggestion";

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
    variant?: ChipVariant;
    selected?: boolean;
    defaultSelected?: boolean;
    onSelectedChange?: (selected: boolean) => void;
    leadingIcon?: ReactNode;
    trailingIcon?: ReactNode;
    onRemove?: () => void;
    removeLabel?: string;
}

const Chip = forwardRef<HTMLButtonElement, ChipProps>(
    function Chip(
        {
            variant = "assist",
            selected,
            defaultSelected = false,
            onSelectedChange,
            leadingIcon,
            trailingIcon,
            onRemove,
            removeLabel = "Remove chip",
            className,
            children,
            type = "button",
            onClick,
            disabled,
            ...props
        },
        ref,
    ) {
        const [internalSelected, setInternalSelected] = useState(defaultSelected);
        const isSelected = selected ?? internalSelected;
        const isSelectable = variant === "filter" || variant === "input";

        const handleClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"] = (event) => {
            if (isSelectable || onSelectedChange) {
                const next = !isSelected;
                if (selected === undefined) setInternalSelected(next);
                onSelectedChange?.(next);
            }
            onClick?.(event);
        };

        const chipButton = (
            <button
                {...props}
                ref={ref}
                type={type}
                disabled={disabled}
                aria-pressed={isSelectable ? isSelected : undefined}
                data-slot="chip"
                data-yakad-state=""
                data-selected={isSelected ? "true" : "false"}
                onClick={handleClick}
                className={chipVariants({ variant, className })}
            >
                {leadingIcon && <span className={styles.chipIcon} aria-hidden="true">{leadingIcon}</span>}
                <span>{children}</span>
                {trailingIcon && <span className={styles.chipIcon} aria-hidden="true">{trailingIcon}</span>}
            </button>
        );

        if (!onRemove) return chipButton;

        return (
            <span className={styles.chipWrap} data-slot="chip-with-remove">
                {chipButton}
                <button
                    type="button"
                    data-yakad-state=""
                    className={styles.chipRemove}
                    aria-label={removeLabel}
                    disabled={disabled}
                    onClick={onRemove}
                >
                    <span aria-hidden="true">×</span>
                </button>
            </span>
        );
    },
);

Chip.displayName = "Chip";

export interface ChipGroupProps extends HTMLAttributes<HTMLDivElement> {
    label: string;
}

function ChipGroup({ label, className, ...props }: ChipGroupProps) {
    return (
        <div
            {...props}
            role="group"
            aria-label={label}
            data-slot="chip-group"
            className={[styles.chipGroup, className].filter(Boolean).join(" ")}
        />
    );
}

ChipGroup.displayName = "ChipGroup";

export { Chip, ChipGroup };
