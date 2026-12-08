"use client";

import * as React from "react";
import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import styles from "../Overlay/Overlay.module.css";
import { cx, type OverlayDataSlotProps } from "../Overlay/utils";

export const AlertDialog = AlertDialogPrimitive.Root;
export type AlertDialogProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Root>;

export type AlertDialogTriggerProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger> & OverlayDataSlotProps;
export const AlertDialogTrigger = React.forwardRef<HTMLButtonElement, AlertDialogTriggerProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-trigger", ...props }, ref) => (
        <AlertDialogPrimitive.Trigger {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
AlertDialogTrigger.displayName = "AlertDialogTrigger";

export interface AlertDialogContentProps extends React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content> {
    overlayClassName?: string;
    "data-slot"?: string;
}
export const AlertDialogContent = React.forwardRef<HTMLDivElement, AlertDialogContentProps>(
    ({ children, className, overlayClassName, "data-slot": dataSlot = "alert-dialog-content", ...props }, ref) => (
        <AlertDialogPrimitive.Portal>
            <AlertDialogPrimitive.Overlay
                data-slot="alert-dialog-overlay"
                className={cx(styles.overlay, overlayClassName)}
            />
            <AlertDialogPrimitive.Content
                {...props}
                ref={ref}
                data-slot={dataSlot}
                className={cx(styles.dialogContent, className)}
            >
                {children}
            </AlertDialogPrimitive.Content>
        </AlertDialogPrimitive.Portal>
    ),
);
AlertDialogContent.displayName = "AlertDialogContent";

export type AlertDialogTitleProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title> & OverlayDataSlotProps;
export const AlertDialogTitle = React.forwardRef<HTMLHeadingElement, AlertDialogTitleProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-title", ...props }, ref) => (
        <AlertDialogPrimitive.Title {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogTitle, className)} />
    ),
);
AlertDialogTitle.displayName = "AlertDialogTitle";

export type AlertDialogDescriptionProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description> & OverlayDataSlotProps;
export const AlertDialogDescription = React.forwardRef<HTMLParagraphElement, AlertDialogDescriptionProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-description", ...props }, ref) => (
        <AlertDialogPrimitive.Description {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogDescription, className)} />
    ),
);
AlertDialogDescription.displayName = "AlertDialogDescription";

export type AlertDialogActionProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action> & OverlayDataSlotProps;
export const AlertDialogAction = React.forwardRef<HTMLButtonElement, AlertDialogActionProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-action", ...props }, ref) => (
        <AlertDialogPrimitive.Action {...props} ref={ref} data-slot={dataSlot} className={cx(styles.alertAction, className)} />
    ),
);
AlertDialogAction.displayName = "AlertDialogAction";

export type AlertDialogCancelProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel> & OverlayDataSlotProps;
export const AlertDialogCancel = React.forwardRef<HTMLButtonElement, AlertDialogCancelProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-cancel", ...props }, ref) => (
        <AlertDialogPrimitive.Cancel {...props} ref={ref} data-slot={dataSlot} className={cx(styles.alertCancel, className)} />
    ),
);
AlertDialogCancel.displayName = "AlertDialogCancel";

export interface AlertDialogRegionProps extends React.ComponentPropsWithoutRef<"div">, OverlayDataSlotProps {}
export const AlertDialogHeader = React.forwardRef<HTMLDivElement, AlertDialogRegionProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-header", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogHeader, className)} />
    ),
);
AlertDialogHeader.displayName = "AlertDialogHeader";

export const AlertDialogFooter = React.forwardRef<HTMLDivElement, AlertDialogRegionProps>(
    ({ className, "data-slot": dataSlot = "alert-dialog-footer", ...props }, ref) => (
        <div {...props} ref={ref} data-slot={dataSlot} className={cx(styles.dialogFooter, className)} />
    ),
);
AlertDialogFooter.displayName = "AlertDialogFooter";
