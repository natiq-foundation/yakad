"use client";

import React from "react";
import * as LabelPrimitive from "@radix-ui/react-label";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Label.module.css";

const labelVariants = cva(styles.root, {
    variants: {
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
        disabled: {
            true: styles.disabled,
            false: null,
        },
    },
    defaultVariants: {
        size: "medium",
        disabled: false,
    },
});

export interface LabelProps
    extends Omit<React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root>, "className">,
        VariantProps<typeof labelVariants> {
    className?: string;
}

const Label = React.forwardRef<
    React.ElementRef<typeof LabelPrimitive.Root>,
    LabelProps
>(function Label({ className, size, disabled, ...props }, ref) {
    return (
        <LabelPrimitive.Root
            {...props}
            ref={ref}
            data-slot="label"
            data-disabled={disabled ? "true" : undefined}
            className={[labelVariants({ size, disabled }), className].filter(Boolean).join(" ")}
        />
    );
});

Label.displayName = "Label";

export { Label, labelVariants };
