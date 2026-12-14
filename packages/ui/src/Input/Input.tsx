import React, { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { resolveControlSize, type ControlSize, type ControlSizeAlias } from "../variants/scale";
import styles from "./Input.module.css";

const inputVariants = cva(styles.root, {
    variants: {
        variant: {
            outlined: styles.outlined,
            filled: styles.filled,
        },
        size: {
            extraSmall: styles.extraSmall,
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
            extraLarge: styles.extraLarge,
        },
    },
    defaultVariants: {
        variant: "outlined",
        size: "medium",
    },
});

export interface InputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
        Omit<VariantProps<typeof inputVariants>, "size"> {
    size?: ControlSize;
    /** @deprecated Use `size`. `normal` is `medium`. */
    boxSize?: Extract<ControlSizeAlias, "small" | "normal" | "large">;
}

/** @deprecated Use `TextField` for text entry. This export remains until the next major release. */
export const Input = forwardRef<HTMLInputElement, InputProps>(
    function Input({
        variant,
        size,
        boxSize,
        className,
        disabled = false,
        "aria-invalid": ariaInvalid,
        ...props
    }, ref) {
        const isInvalid = Boolean(ariaInvalid && ariaInvalid !== "false");

        return (
            <input
                {...props}
                ref={ref}
                disabled={disabled}
                aria-invalid={ariaInvalid}
                data-slot="input"
                data-invalid={isInvalid ? "true" : undefined}
                className={inputVariants({
                    variant,
                    size: resolveControlSize(size ?? boxSize),
                    className,
                })}
            />
        );
    },
);

Input.displayName = "Input";

export { inputVariants };
