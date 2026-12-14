"use client";

import {
    createContext,
    forwardRef,
    useContext,
    useState,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
} from "react";
import { cva } from "class-variance-authority";
import type { ControlSize } from "../variants/scale";
import styles from "../ActionControls.module.css";

const toggleButtonVariants = cva(styles.toggleButton, {
    variants: {
        variant: {
            standard: null,
            outlined: null,
            filled: styles.filled,
        },
        size: {
            extraSmall: styles.extraSmall,
            small: styles.small,
            medium: null,
            large: styles.large,
            extraLarge: styles.extraLarge,
        },
    },
    defaultVariants: {
        variant: "standard",
        size: "medium",
    },
});

type ToggleGroupValue = string | string[] | undefined;
type ToggleGroupType = "single" | "multiple";

interface ToggleGroupContextValue {
    type: ToggleGroupType;
    value: ToggleGroupValue;
    disabled: boolean;
    allowEmpty: boolean;
    onValueChange: (value: ToggleGroupValue) => void;
}

const ToggleGroupContext = createContext<ToggleGroupContextValue | null>(null);

export interface ToggleButtonGroupProps extends Omit<HTMLAttributes<HTMLDivElement>, "onChange"> {
    label: string;
    type?: ToggleGroupType;
    value?: ToggleGroupValue;
    defaultValue?: ToggleGroupValue;
    onValueChange?: (value: ToggleGroupValue) => void;
    disabled?: boolean;
    allowEmpty?: boolean;
    orientation?: "horizontal" | "vertical";
}

function ToggleButtonGroup({
    label,
    type = "single",
    value,
    defaultValue,
    onValueChange,
    disabled = false,
    allowEmpty = true,
    orientation = "horizontal",
    className,
    children,
    ...props
}: ToggleButtonGroupProps) {
    const [internalValue, setInternalValue] = useState<ToggleGroupValue>(defaultValue);
    const currentValue = value === undefined ? internalValue : value;

    const updateValue = (nextValue: ToggleGroupValue) => {
        if (value === undefined) setInternalValue(nextValue);
        onValueChange?.(nextValue);
    };

    return (
        <ToggleGroupContext.Provider
            value={{ type, value: currentValue, disabled, allowEmpty, onValueChange: updateValue }}
        >
            <div
                {...props}
                role="group"
                aria-label={label}
                data-slot="toggle-button-group"
                data-orientation={orientation}
                className={[styles.toggleGroup, className].filter(Boolean).join(" ")}
            >
                {children}
            </div>
        </ToggleGroupContext.Provider>
    );
}

export interface ToggleButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
    value?: string;
    pressed?: boolean;
    defaultPressed?: boolean;
    onPressedChange?: (pressed: boolean) => void;
    variant?: "standard" | "outlined" | "filled";
    size?: ControlSize;
}

const ToggleButton = forwardRef<HTMLButtonElement, ToggleButtonProps>(
    function ToggleButton(
        {
            value,
            pressed,
            defaultPressed = false,
            onPressedChange,
            variant = "standard",
            size = "medium",
            disabled = false,
            className,
            children,
            onClick,
            type: buttonType = "button",
            ...props
        },
        ref,
    ) {
        const group = useContext(ToggleGroupContext);
        const [internalPressed, setInternalPressed] = useState(defaultPressed);
        const groupPressed = group && value !== undefined
            ? group.type === "single"
                ? group.value === value
                : Array.isArray(group.value) && group.value.includes(value)
            : false;
        const isPressed = group && value !== undefined
            ? groupPressed
            : pressed ?? internalPressed;
        const isDisabled = disabled || Boolean(group?.disabled);

        const handleClick: ButtonHTMLAttributes<HTMLButtonElement>["onClick"] = (event) => {
            if (!isDisabled) {
                const next = !isPressed;
                let reportedPressed = next;
                if (group && value !== undefined) {
                    if (group.type === "single") {
                        const nextValue = next || !group.allowEmpty ? value : undefined;
                        group.onValueChange(nextValue);
                        reportedPressed = nextValue === value;
                    } else {
                        const current = Array.isArray(group.value) ? group.value : [];
                        group.onValueChange(
                            next
                                ? [...current, value]
                                : current.filter((item) => item !== value),
                        );
                    }
                } else if (pressed === undefined) {
                    setInternalPressed(next);
                }
                onPressedChange?.(reportedPressed);
            }
            onClick?.(event);
        };

        return (
            <button
                {...props}
                ref={ref}
                type={buttonType}
                disabled={isDisabled}
                aria-pressed={isPressed}
                data-slot="toggle-button"
                data-yakad-state=""
                data-selected={isPressed ? "true" : "false"}
                onClick={handleClick}
                className={toggleButtonVariants({ variant, size, className })}
            >
                {children}
            </button>
        );
    },
);

ToggleButton.displayName = "ToggleButton";

export { ToggleButton, ToggleButtonGroup };
