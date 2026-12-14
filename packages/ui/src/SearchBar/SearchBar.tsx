"use client";

import {
    forwardRef,
    useState,
    type InputHTMLAttributes,
    type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import styles from "../FormControls.module.css";

const searchBarVariants = cva(styles.searchBar, {
    variants: {
        size: {
            small: styles.small,
            medium: null,
        },
        variant: {
            docked: null,
            fullScreen: styles.fullScreen,
        },
    },
    defaultVariants: {
        size: "medium",
        variant: "docked",
    },
});

export type SearchBarSize = "small" | "medium";
export type SearchBarVariant = "docked" | "fullScreen";

export interface SearchBarProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "size" | "value" | "defaultValue"> {
    value?: string;
    defaultValue?: string;
    size?: SearchBarSize;
    variant?: SearchBarVariant;
    label?: string;
    leadingIcon?: ReactNode;
    trailingAction?: ReactNode;
    clearable?: boolean;
    clearLabel?: string;
    onValueChange?: (value: string) => void;
    onClear?: () => void;
}

const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(
    function SearchBar(
        {
            size = "medium",
            variant = "docked",
            label = "Search",
            leadingIcon,
            trailingAction,
            clearable = true,
            clearLabel = "Clear search",
            onValueChange,
            onClear,
            onChange,
            value,
            defaultValue,
            className,
            placeholder = "Search",
            disabled,
            "aria-invalid": ariaInvalid,
            ...props
        },
        ref,
    ) {
        const [internalValue, setInternalValue] = useState(defaultValue ?? "");
        const currentValue = value ?? internalValue;
        const hasValue = currentValue.length > 0;
        const isInvalid = ariaInvalid === true || ariaInvalid === "true";

        const handleChange: InputHTMLAttributes<HTMLInputElement>["onChange"] = (event) => {
            if (value === undefined) setInternalValue(event.currentTarget.value);
            onChange?.(event);
            onValueChange?.(event.currentTarget.value);
        };

        const handleClear = () => {
            if (value === undefined) setInternalValue("");
            onValueChange?.("");
            onClear?.();
        };

        return (
            <div
                className={searchBarVariants({ size, variant, className })}
                data-slot="search-bar"
                data-yakad-state="group"
                data-invalid={isInvalid ? "true" : undefined}
            >
                <span className={styles.searchIcon} aria-hidden="true">
                    {leadingIcon ?? (
                        <svg viewBox="0 0 24 24" width="24" height="24" fill="none">
                            <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.8" />
                            <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                        </svg>
                    )}
                </span>
                <input
                    {...props}
                    ref={ref}
                    type="search"
                    value={currentValue}
                    disabled={disabled}
                    placeholder={placeholder}
                    aria-label={props["aria-label"] ?? label}
                    aria-invalid={isInvalid || undefined}
                    onChange={handleChange}
                    className={styles.searchInput}
                />
                {clearable && hasValue && !disabled && (
                    <button type="button" data-yakad-state="" className={styles.searchAction} aria-label={clearLabel} onClick={handleClear}>
                        <span aria-hidden="true">×</span>
                    </button>
                )}
                {trailingAction}
            </div>
        );
    },
);

SearchBar.displayName = "SearchBar";

export { SearchBar };
