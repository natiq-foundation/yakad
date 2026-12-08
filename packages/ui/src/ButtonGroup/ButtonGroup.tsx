"use client";

import React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Divider } from "../Divider/Divider";
import styles from "./ButtonGroup.module.css";

const buttonGroupVariants = cva(styles.root, {
    variants: {
        orientation: {
            horizontal: styles.horizontal,
            vertical: styles.vertical,
        },
    },
    defaultVariants: {
        orientation: "horizontal",
    },
});

export type ButtonGroupProps = React.ComponentPropsWithoutRef<"div"> &
    VariantProps<typeof buttonGroupVariants>;

function ButtonGroup({
    className,
    orientation = "horizontal",
    ...props
}: ButtonGroupProps) {
    return (
        <div
            role="group"
            data-slot="button-group"
            data-orientation={orientation}
            className={[buttonGroupVariants({ orientation }), className]
                .filter(Boolean)
                .join(" ")}
            {...props}
        />
    );
}

export type ButtonGroupTextProps = React.ComponentPropsWithoutRef<"div"> & {
    asChild?: boolean;
};

function ButtonGroupText({
    className,
    asChild = false,
    ...props
}: ButtonGroupTextProps) {
    const Component = asChild ? Slot : "div";

    return (
        <Component
            data-slot="button-group-text"
            className={[styles.text, className].filter(Boolean).join(" ")}
            {...props}
        />
    );
}

export type ButtonGroupSeparatorProps = Omit<
    React.ComponentProps<typeof Divider>,
    "orientation"
> & {
    orientation?: "horizontal" | "vertical";
};

function ButtonGroupSeparator({
    className,
    orientation = "vertical",
    ...props
}: ButtonGroupSeparatorProps) {
    return (
        <Divider
            data-slot="button-group-separator"
            orientation={orientation}
            decorative
            className={[styles.separator, className]
                .filter(Boolean)
                .join(" ")}
            {...props}
        />
    );
}

export { ButtonGroup, ButtonGroupSeparator, ButtonGroupText };
