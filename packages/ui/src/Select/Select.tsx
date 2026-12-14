"use client";

import {
    forwardRef,
    type ComponentPropsWithoutRef,
    type ElementRef,
} from "react";
import * as SelectPrimitive from "@radix-ui/react-select";
import { cva } from "class-variance-authority";
import styles from "../FormControls.module.css";

const selectTriggerVariants = cva(styles.selectTrigger);

const Select = SelectPrimitive.Root;
const SelectValue = SelectPrimitive.Value;
const SelectGroup = SelectPrimitive.Group;

export type SelectProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Root>;

export type SelectTriggerProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>;
const SelectTrigger = forwardRef<
    ElementRef<typeof SelectPrimitive.Trigger>,
    SelectTriggerProps
>(function SelectTrigger({ className, children, ...props }, ref) {
    return (
        <SelectPrimitive.Trigger
            {...props}
            ref={ref}
            data-slot="select-trigger"
            data-yakad-state=""
            className={selectTriggerVariants({ className })}
        >
            {children}
            <SelectPrimitive.Icon className={styles.selectIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
                    <path d="m7 10 5 5 5-5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </SelectPrimitive.Icon>
        </SelectPrimitive.Trigger>
    );
});
SelectTrigger.displayName = "SelectTrigger";

export type SelectContentProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Content>;
const SelectContent = forwardRef<
    ElementRef<typeof SelectPrimitive.Content>,
    SelectContentProps
>(function SelectContent(
    { className, children, position = "popper", sideOffset = 4, ...props },
    ref,
) {
    return (
        <SelectPrimitive.Portal>
            <SelectPrimitive.Content
                {...props}
                ref={ref}
                position={position}
                sideOffset={sideOffset}
                data-slot="select-content"
                className={[styles.selectContent, className].filter(Boolean).join(" ")}
            >
                <SelectPrimitive.ScrollUpButton className={styles.selectScrollButton} aria-hidden="true">⌃</SelectPrimitive.ScrollUpButton>
                <SelectPrimitive.Viewport className={styles.selectViewport}>
                    {children}
                </SelectPrimitive.Viewport>
                <SelectPrimitive.ScrollDownButton className={styles.selectScrollButton} aria-hidden="true">⌄</SelectPrimitive.ScrollDownButton>
            </SelectPrimitive.Content>
        </SelectPrimitive.Portal>
    );
});
SelectContent.displayName = "SelectContent";

export type SelectItemProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Item>;
const SelectItem = forwardRef<
    ElementRef<typeof SelectPrimitive.Item>,
    SelectItemProps
>(function SelectItem({ className, children, ...props }, ref) {
    return (
        <SelectPrimitive.Item
            {...props}
            ref={ref}
            data-slot="select-item"
            data-yakad-state=""
            className={[styles.selectItem, className].filter(Boolean).join(" ")}
        >
            <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
            <SelectPrimitive.ItemIndicator className={styles.selectItemIndicator} aria-hidden="true">
                <span>✓</span>
            </SelectPrimitive.ItemIndicator>
        </SelectPrimitive.Item>
    );
});
SelectItem.displayName = "SelectItem";

export type SelectLabelProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Label>;
const SelectLabel = forwardRef<
    ElementRef<typeof SelectPrimitive.Label>,
    SelectLabelProps
>(function SelectLabel({ className, ...props }, ref) {
    return <SelectPrimitive.Label {...props} ref={ref} className={[styles.selectLabel, className].filter(Boolean).join(" ")} />;
});
SelectLabel.displayName = "SelectLabel";

export type SelectSeparatorProps = ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>;
const SelectSeparator = forwardRef<
    ElementRef<typeof SelectPrimitive.Separator>,
    SelectSeparatorProps
>(function SelectSeparator({ className, ...props }, ref) {
    return <SelectPrimitive.Separator {...props} ref={ref} className={[styles.selectSeparator, className].filter(Boolean).join(" ")} />;
});
SelectSeparator.displayName = "SelectSeparator";

export {
    Select,
    SelectValue,
    SelectGroup,
    SelectTrigger,
    SelectContent,
    SelectItem,
    SelectLabel,
    SelectSeparator,
};
