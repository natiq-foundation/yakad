"use client";

import * as React from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import styles from "../Overlay/Overlay.module.css";
import { cx, type OverlayDataSlotProps } from "../Overlay/utils";

export const Popover = PopoverPrimitive.Root;
export type PopoverProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Root>;

export type PopoverTriggerProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Trigger> & OverlayDataSlotProps;
export const PopoverTrigger = React.forwardRef<HTMLButtonElement, PopoverTriggerProps>(
    ({ className, "data-slot": dataSlot = "popover-trigger", ...props }, ref) => (
        <PopoverPrimitive.Trigger {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
PopoverTrigger.displayName = "PopoverTrigger";

export type PopoverAnchorProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Anchor> & OverlayDataSlotProps;
export const PopoverAnchor = React.forwardRef<HTMLDivElement, PopoverAnchorProps>(
    ({ className, "data-slot": dataSlot = "popover-anchor", ...props }, ref) => (
        <PopoverPrimitive.Anchor {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
PopoverAnchor.displayName = "PopoverAnchor";

export interface PopoverContentProps extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content> {
    "data-slot"?: string;
}
export const PopoverContent = React.forwardRef<HTMLDivElement, PopoverContentProps>(
    ({ className, sideOffset = 8, collisionPadding = 8, "data-slot": dataSlot = "popover-content", ...props }, ref) => (
        <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
                {...props}
                ref={ref}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                data-slot={dataSlot}
                className={cx(styles.popoverContent, className)}
            />
        </PopoverPrimitive.Portal>
    ),
);
PopoverContent.displayName = "PopoverContent";

export type PopoverCloseProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Close> & OverlayDataSlotProps;
export const PopoverClose = React.forwardRef<HTMLButtonElement, PopoverCloseProps>(
    ({ className, "data-slot": dataSlot = "popover-close", ...props }, ref) => (
        <PopoverPrimitive.Close {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
PopoverClose.displayName = "PopoverClose";

export type PopoverArrowProps = React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Arrow> & OverlayDataSlotProps;
export const PopoverArrow = React.forwardRef<SVGSVGElement, PopoverArrowProps>(
    ({ className, "data-slot": dataSlot = "popover-arrow", ...props }, ref) => (
        <PopoverPrimitive.Arrow {...props} ref={ref} data-slot={dataSlot} className={cx(styles.popoverArrow, className)} />
    ),
);
PopoverArrow.displayName = "PopoverArrow";
