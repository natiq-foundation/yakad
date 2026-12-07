"use client";

import {
    forwardRef,
    type ComponentPropsWithoutRef,
    type CSSProperties,
    type KeyboardEvent,
    type MouseEvent,
    type ReactNode,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import {
    createResponsiveStyleVariables,
    type LayoutSpacingValue,
    type ResponsiveValue,
} from "../Layout/responsive";
import styles from "./Card.module.css";

const cardVariants = cva(styles.root, {
    variants: {
        variant: {
            elevated: styles.elevated,
            filled: styles.filled,
            outlined: styles.outlined,
        },
        interactive: {
            true: styles.interactive,
            false: null,
        },
        dragged: {
            true: styles.dragged,
            false: null,
        },
        disabled: {
            true: styles.disabled,
            false: null,
        },
    },
    defaultVariants: {
        variant: "elevated",
        interactive: false,
        dragged: false,
        disabled: false,
    },
});

export type CardProps = Omit<
    ComponentPropsWithoutRef<"div">,
    "children"
> &
    VariantProps<typeof cardVariants> & {
        children?: ReactNode;
        /** Content padding. Accepts Yakad spacing aliases, CSS lengths, or responsive maps. */
        padding?: ResponsiveValue<LayoutSpacingValue>;
    };

const Card = forwardRef<HTMLDivElement, CardProps>(
    (
        {
            variant = "elevated",
            interactive = false,
            dragged = false,
            disabled = false,
            padding,
            className,
            children,
            style,
            role,
            tabIndex,
            onClick,
            onKeyDown,
            onKeyUp,
            ...props
        },
        ref
    ) => {
        const handleClick = (event: MouseEvent<HTMLDivElement>) => {
            if (interactive && disabled) {
                event.preventDefault();
                event.stopPropagation();
                return;
            }
            onClick?.(event);
        };

        const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
            onKeyDown?.(event);
            if (
                event.defaultPrevented ||
                !interactive ||
                disabled ||
                event.target !== event.currentTarget
            ) {
                return;
            }

            if (event.key === "Enter") {
                event.preventDefault();
                event.currentTarget.click();
            } else if (event.key === " ") {
                event.preventDefault();
            }
        };

        const handleKeyUp = (event: KeyboardEvent<HTMLDivElement>) => {
            onKeyUp?.(event);
            if (
                event.defaultPrevented ||
                !interactive ||
                disabled ||
                event.target !== event.currentTarget
            ) {
                return;
            }

            if (event.key === " ") {
                event.preventDefault();
                event.currentTarget.click();
            }
        };

        const paddingVariables = createResponsiveStyleVariables(
            padding,
            "--yakad-card-content-padding"
        );

        return (
            <div
                {...props}
                ref={ref}
                role={role ?? (interactive ? "button" : undefined)}
                tabIndex={disabled && interactive ? -1 : (tabIndex ?? (interactive ? 0 : undefined))}
                onClick={handleClick}
                onKeyDown={handleKeyDown}
                onKeyUp={handleKeyUp}
                className={cardVariants({
                    variant,
                    interactive,
                    dragged,
                    disabled,
                    className,
                })}
                style={{ ...style, ...paddingVariables } as CSSProperties}
                data-disabled={disabled ? "" : undefined}
                data-interactive={interactive ? "" : undefined}
                aria-disabled={disabled || undefined}
            >
                <div className={styles.content}>{children}</div>
            </div>
        );
    }
);

Card.displayName = "Card";

export type CardIconProps = ComponentPropsWithoutRef<"span">;

const CardIcon = forwardRef<HTMLSpanElement, CardIconProps>(
    ({ className, ...props }, ref) => (
        <span
            {...props}
            ref={ref}
            className={[styles.icon, className].filter(Boolean).join(" ")}
        />
    )
);

CardIcon.displayName = "CardIcon";

export type CardHeaderProps = ComponentPropsWithoutRef<"div">;
const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
    ({ className, ...props }, ref) => (
        <div {...props} ref={ref} className={[styles.header, className].filter(Boolean).join(" ")} />
    )
);
CardHeader.displayName = "CardHeader";

export type CardTitleProps = ComponentPropsWithoutRef<"h3">;
const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
    ({ className, ...props }, ref) => (
        <h3 {...props} ref={ref} className={[styles.title, className].filter(Boolean).join(" ")} />
    )
);
CardTitle.displayName = "CardTitle";

export type CardDescriptionProps = ComponentPropsWithoutRef<"p">;
const CardDescription = forwardRef<HTMLParagraphElement, CardDescriptionProps>(
    ({ className, ...props }, ref) => (
        <p {...props} ref={ref} className={[styles.description, className].filter(Boolean).join(" ")} />
    )
);
CardDescription.displayName = "CardDescription";

export type CardContentProps = ComponentPropsWithoutRef<"div">;
const CardContent = forwardRef<HTMLDivElement, CardContentProps>(
    ({ className, ...props }, ref) => (
        <div {...props} ref={ref} className={[styles.body, className].filter(Boolean).join(" ")} />
    )
);
CardContent.displayName = "CardContent";

export type CardActionsProps = ComponentPropsWithoutRef<"div">;
const CardActions = forwardRef<HTMLDivElement, CardActionsProps>(
    ({ className, ...props }, ref) => (
        <div {...props} ref={ref} className={[styles.actions, className].filter(Boolean).join(" ")} />
    )
);
CardActions.displayName = "CardActions";

export { Card, CardIcon, CardHeader, CardTitle, CardDescription, CardContent, CardActions, cardVariants };
