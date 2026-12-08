import React, { forwardRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Input.module.css";

const inputVariants = cva(styles.root, {
    variants: {
        variant: {
            outlined: styles.outlined,
            filled: styles.filled,
        },
        boxSize: {
            small: styles.small,
            normal: styles.normal,
            large: styles.large,
        },
    },
    defaultVariants: {
        variant: "outlined",
        boxSize: "normal",
    },
});

export interface InputProps
    extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
        VariantProps<typeof inputVariants> {
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    function Input({
        variant,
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
                className={inputVariants({ variant, boxSize, className })}
            />
        );
    },
);

Input.displayName = "Input";

export { inputVariants };
