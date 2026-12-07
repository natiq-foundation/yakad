"use client";

import * as React from "react";
import * as AvatarPrimitive from "@radix-ui/react-avatar";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Avatar.module.css";

const avatarVariants = cva(styles.root, {
    variants: {
        size: {
            extraSmall: styles.extraSmall,
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
            extraLarge: styles.extraLarge,
            /** @deprecated Use `medium`. */
            default: styles.medium,
        },
        shape: {
            circular: styles.circular,
            rounded: styles.rounded,
            square: styles.square,
        },
    },
    defaultVariants: {
        size: "medium",
        shape: "circular",
    },
});

export interface AvatarProps
    extends Omit<React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Root>, "className">,
        VariantProps<typeof avatarVariants> {
    className?: string;
}

const Avatar = React.forwardRef<
    React.ElementRef<typeof AvatarPrimitive.Root>,
    AvatarProps
>(function Avatar({ size, shape, className, ...props }, ref) {
    return (
        <AvatarPrimitive.Root
            {...props}
            ref={ref}
            data-slot="avatar"
            data-size={size === "default" ? "medium" : size ?? "medium"}
            data-shape={shape ?? "circular"}
            className={[avatarVariants({ size, shape }), className].filter(Boolean).join(" ")}
        />
    );
});

Avatar.displayName = "Avatar";

export interface AvatarImageProps extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Image> {}

const AvatarImage = React.forwardRef<
    React.ElementRef<typeof AvatarPrimitive.Image>,
    AvatarImageProps
>(function AvatarImage({ className, ...props }, ref) {
    return (
        <AvatarPrimitive.Image
            {...props}
            ref={ref}
            data-slot="avatar-image"
            className={[styles.image, className].filter(Boolean).join(" ")}
        />
    );
});

AvatarImage.displayName = "AvatarImage";

export interface AvatarFallbackProps extends React.ComponentPropsWithoutRef<typeof AvatarPrimitive.Fallback> {}

const AvatarFallback = React.forwardRef<
    React.ElementRef<typeof AvatarPrimitive.Fallback>,
    AvatarFallbackProps
>(function AvatarFallback({ className, ...props }, ref) {
    return (
        <AvatarPrimitive.Fallback
            {...props}
            ref={ref}
            data-slot="avatar-fallback"
            className={[styles.fallback, className].filter(Boolean).join(" ")}
        />
    );
});

AvatarFallback.displayName = "AvatarFallback";

export { Avatar, AvatarImage, AvatarFallback, avatarVariants };
