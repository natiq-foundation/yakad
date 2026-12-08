"use client";

import * as React from "react";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import styles from "../Overlay/Overlay.module.css";
import { cx, type OverlayDataSlotProps } from "../Overlay/utils";

export const Dialog = DialogPrimitive.Root;
export type DialogProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>;

export type DialogTriggerProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Trigger> & OverlayDataSlotProps;
export const DialogTrigger = React.forwardRef<HTMLButtonElement, DialogTriggerProps>(
    ({ className, "data-slot": dataSlot = "dialog-trigger", ...props }, ref) => (
        <DialogPrimitive.Trigger
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={className}
        />
    ),
);
DialogTrigger.displayName = "DialogTrigger";

export interface DialogContentProps extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content> {
    /** Optional class for the modal scrim. */
    overlayClassName?: string;
    "data-slot"?: string;
}
export const DialogContent = React.forwardRef<HTMLDivElement, DialogContentProps>(
    (
        {
            children,
            className,
            overlayClassName,
            "data-slot": dataSlot = "dialog-content",
            ...props
        },
        ref,
    ) => (
        <DialogPrimitive.Portal>
            <DialogPrimitive.Overlay
                data-slot="dialog-overlay"
                className={cx(styles.overlay, overlayClassName)}
            />
            <DialogPrimitive.Content
                {...props}
                ref={ref}
                data-slot={dataSlot}
                className={cx(styles.dialogContent, className)}
            >
                {children}
            </DialogPrimitive.Content>
        </DialogPrimitive.Portal>
    ),
);
DialogContent.displayName = "DialogContent";

export type DialogTitleProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title> & OverlayDataSlotProps;
export const DialogTitle = React.forwardRef<HTMLHeadingElement, DialogTitleProps>(
    ({ className, "data-slot": dataSlot = "dialog-title", ...props }, ref) => (
        <DialogPrimitive.Title
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.dialogTitle, className)}
        />
    ),
);
DialogTitle.displayName = "DialogTitle";

export type DialogDescriptionProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description> & OverlayDataSlotProps;
export const DialogDescription = React.forwardRef<HTMLParagraphElement, DialogDescriptionProps>(
    ({ className, "data-slot": dataSlot = "dialog-description", ...props }, ref) => (
        <DialogPrimitive.Description
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.dialogDescription, className)}
        />
    ),
);
DialogDescription.displayName = "DialogDescription";

export type DialogCloseProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Close> & OverlayDataSlotProps;
export const DialogClose = React.forwardRef<HTMLButtonElement, DialogCloseProps>(
    ({ className, "data-slot": dataSlot = "dialog-close", ...props }, ref) => (
        <DialogPrimitive.Close
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.dialogClose, className)}
        />
    ),
);
DialogClose.displayName = "DialogClose";

export interface DialogRegionProps extends React.ComponentPropsWithoutRef<"div">, OverlayDataSlotProps {}
export const DialogHeader = React.forwardRef<HTMLDivElement, DialogRegionProps>(
    ({ className, "data-slot": dataSlot = "dialog-header", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogHeader, className)} />
    ),
);
DialogHeader.displayName = "DialogHeader";

export const DialogFooter = React.forwardRef<HTMLDivElement, DialogRegionProps>(
    ({ className, "data-slot": dataSlot = "dialog-footer", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogFooter, className)} />
    ),
);
DialogFooter.displayName = "DialogFooter";
