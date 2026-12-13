"use client";

import {
    forwardRef,
    type KeyboardEvent,
    type MouseEvent,
} from "react";
import { Card as CardFrame, type CardProps } from "./Card";

const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
    {
        interactive = false,
        disabled = false,
        onClick,
        onKeyDown,
        onKeyUp,
        ...props
    },
    ref,
) {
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

    return (
        <CardFrame
            {...props}
            ref={ref}
            interactive={interactive}
            disabled={disabled}
            onClick={handleClick}
            onKeyDown={handleKeyDown}
            onKeyUp={handleKeyUp}
        />
    );
});

Card.displayName = "Card";

export { Card };
