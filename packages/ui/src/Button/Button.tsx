"use client";

import React, { forwardRef } from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { buttonTokens } from "../Theme/component/Button/tokens";
import styles from "./Button.module.css";

const buttonVariants = cva(styles.root, {
    variants: {
        variant: {
            filled: styles.filled,
            filledTonal: styles.tonal,
            tonal: styles.tonal,
            elevated: styles.elevated,
            outlined: styles.outlined,
            text: styles.text,
        },
        size: {
            extraSmall: styles.extraSmall,
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
            extraLarge: styles.extraLarge,
        },
        shape: {
            round: styles.round,
            square: styles.square,
        },
        disabled: {
            true: styles.disabled,
            false: null,
        },
        iconOnly: {
            true: styles.iconOnly,
            false: null,
        },
    },
    defaultVariants: {
        variant: "filled",
        size: "medium",
        shape: buttonTokens.shape.default,
        disabled: false,
        iconOnly: false,
    },
});

type ButtonVariantProps = VariantProps<typeof buttonVariants>;

type NativeButtonProps = Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    "color"
> &
    ButtonVariantProps & {
        asChild?: false;
    };

type SlottedButtonProps = Omit<
    React.ComponentPropsWithoutRef<typeof Slot>,
    "children" | "className"
> &
    ButtonVariantProps & {
        asChild: true;
        children: React.ReactElement;
        className?: string;
        disabled?: boolean;
    };

export type ButtonProps = NativeButtonProps | SlottedButtonProps;

const Button = forwardRef<HTMLElement, ButtonProps>((props, ref) => {
    if (props.asChild) {
        const {
            asChild,
            variant,
            size,
            shape,
            disabled = false,
            iconOnly,
            className,
            children,
            tabIndex,
            "aria-disabled": ariaDisabled,
            ...slotProps
        } = props;

        void asChild;

        return (
            <Slot
                ref={ref}
                {...slotProps}
                className={[
                    buttonVariants({
                        variant,
                        size,
                        shape,
                        disabled,
                        iconOnly,
                    }),
                    className,
                ]
                    .filter(Boolean)
                    .join(" ")}
                aria-disabled={disabled || ariaDisabled || undefined}
                data-disabled={disabled ? "" : undefined}
                tabIndex={disabled ? -1 : tabIndex}
            >
                {children}
            </Slot>
        );
    }

    const {
        variant,
        size,
        shape,
        disabled = false,
        iconOnly,
        className,
        type = "button",
        ...buttonProps
    } = props;

    return (
        <button
            ref={ref as React.Ref<HTMLButtonElement>}
            type={type}
            disabled={disabled}
            className={[
                buttonVariants({
                    variant,
                    size,
                    shape,
                    disabled,
                    iconOnly,
                }),
                className,
            ]
                .filter(Boolean)
                .join(" ")}
            {...buttonProps}
        />
    );
});

Button.displayName = "Button";

export type IconButtonProps = Omit<NativeButtonProps, "children" | "iconOnly"> & {
    /** Accessible name describing the icon action. */
    "aria-label": string;
    children: React.ReactNode;
};

const IconButton = forwardRef<HTMLElement, IconButtonProps>(
    ({ variant = "text", size = "small", shape = "round", ...props }, ref) => (
        <Button
            {...props}
            ref={ref}
            variant={variant}
            size={size}
            shape={shape}
            iconOnly
        />
    )
);

IconButton.displayName = "IconButton";

export { Button, IconButton, buttonVariants };
