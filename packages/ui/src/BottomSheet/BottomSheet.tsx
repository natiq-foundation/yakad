"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import styles from "../Overlay/Overlay.module.css";
import { cx, type OverlayDataSlotProps } from "../Overlay/utils";

export const BottomSheet = DialogPrimitive.Root;
export type BottomSheetProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;
export type BottomSheetSize = "small" | "medium" | "large" | "full";

export type BottomSheetTriggerProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger> & OverlayDataSlotProps;
export const BottomSheetTrigger = React.forwardRef<HTMLButtonElement, BottomSheetTriggerProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-trigger", ...props }, ref) => (
        <DialogPrimitive.Trigger {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
BottomSheetTrigger.displayName = "BottomSheetTrigger";

export interface BottomSheetContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    size?: BottomSheetSize;
    /** When false, Escape and outside interaction do not dismiss the sheet. */
    dismissible?: boolean;
    overlayClassName?: string;
    "data-slot"?: string;
}
export const BottomSheetContent = React.forwardRef<HTMLDivElement, BottomSheetContentProps>(
    (
        {
            children,
            className,
            size = "medium",
            dismissible = true,
            overlayClassName,
            onEscapeKeyDown,
            onInteractOutside,
            "data-slot": dataSlot = "bottom-sheet-content",
            ...props
        },
        ref,
    ) => (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay
                data-slot="bottom-sheet-overlay"
                className={cx(styles.overlay, overlayClassName)}
            />
            <DialogPrimitive.Content
                {...props}
                ref={ref}
                data-slot={dataSlot}
                data-size={size}
                className={cx(styles.bottomSheetContent, className)}
                onEscapeKeyDown={(event) => {
                    if (!dismissible) event.preventDefault();
                    onEscapeKeyDown?.(event);
                }}
                onInteractOutside={(event) => {
                    if (!dismissible) event.preventDefault();
                    onInteractOutside?.(event);
                }}
            >
                {children}
            </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
    ),
);
BottomSheetContent.displayName = "BottomSheetContent";

export type BottomSheetTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> & OverlayDataSlotProps;
export const BottomSheetTitle = React.forwardRef<HTMLHeadingElement, BottomSheetTitleProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-title", ...props }, ref) => (
        <DialogPrimitive.Title {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogTitle, className)} />
    ),
);
BottomSheetTitle.displayName = "BottomSheetTitle";

export type BottomSheetDescriptionProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> & OverlayDataSlotProps;
export const BottomSheetDescription = React.forwardRef<HTMLParagraphElement, BottomSheetDescriptionProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-description", ...props }, ref) => (
        <DialogPrimitive.Description {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogDescription, className)} />
    ),
);
BottomSheetDescription.displayName = "BottomSheetDescription";

export type BottomSheetCloseProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close> & OverlayDataSlotProps;
export const BottomSheetClose = React.forwardRef<HTMLButtonElement, BottomSheetCloseProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-close", ...props }, ref) => (
        <DialogPrimitive.Close {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogClose, className)} />
    ),
);
BottomSheetClose.displayName = "BottomSheetClose";

export interface BottomSheetRegionProps extends React.ComponentPropsWithoutRef<"div">, OverlayDataSlotProps {}
export const BottomSheetHeader = React.forwardRef<HTMLDivElement, BottomSheetRegionProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-header", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.bottomSheetHeader, className)} />
    ),
);
BottomSheetHeader.displayName = "BottomSheetHeader";

export const BottomSheetFooter = React.forwardRef<HTMLDivElement, BottomSheetRegionProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-footer", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.bottomSheetFooter, className)} />
    ),
);
BottomSheetFooter.displayName = "BottomSheetFooter";

export interface BottomSheetHandleProps extends React.ComponentPropsWithoutRef<"div">, OverlayDataSlotProps {}
export const BottomSheetHandle = React.forwardRef<HTMLDivElement, BottomSheetHandleProps>(
    ({ className, "data-slot": dataSlot = "bottom-sheet-handle", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} aria-hidden="true" className={cx(styles.bottomSheetHandle, className)} />
    ),
);
BottomSheetHandle.displayName = "BottomSheetHandle";
