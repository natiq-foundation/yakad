"use client";

import * as React from "react";
import * as DropdownMenuPrimitive from "@radix-ui/react-dropdown-menu";
import styles from "../Overlay/Overlay.module.css";
import { cx, type OverlayDataSlotProps } from "../Overlay/utils";

export const Menu = DropdownMenuPrimitive.Root;
export type MenuProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Root>;
export const MenuGroup = DropdownMenuPrimitive.Group;
export type MenuGroupProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Group>;
export const MenuRadioGroup = DropdownMenuPrimitive.RadioGroup;
export type MenuRadioGroupProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioGroup>;
export const MenuSub = DropdownMenuPrimitive.Sub;
export type MenuSubProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Sub>;

export type MenuTriggerProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Trigger> & OverlayDataSlotProps;
export const MenuTrigger = React.forwardRef<HTMLButtonElement, MenuTriggerProps>(
    ({ className, "data-slot": dataSlot = "menu-trigger", ...props }, ref) => (
        <DropdownMenuPrimitive.Trigger {...props} ref={ref} data-slot={dataSlot} className={className} />
    ),
);
MenuTrigger.displayName = "MenuTrigger";

export interface MenuContentProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Content> {
    "data-slot"?: string;
}
export const MenuContent = React.forwardRef<HTMLDivElement, MenuContentProps>(
    ({ className, sideOffset = 4, collisionPadding = 8, "data-slot": dataSlot = "menu-content", ...props }, ref) => (
        <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.Content
                {...props}
                ref={ref}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                data-slot={dataSlot}
                className={cx(styles.menuContent, className)}
            />
        </DropdownMenuPrimitive.Portal>
    ),
);
MenuContent.displayName = "MenuContent";

export interface MenuItemProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Item> {
    inset?: boolean;
    "data-slot"?: string;
}
export const MenuItem = React.forwardRef<HTMLDivElement, MenuItemProps>(
    ({ className, inset = false, "data-slot": dataSlot = "menu-item", ...props }, ref) => (
        <DropdownMenuPrimitive.Item
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.menuItem, inset && styles.menuItemInset, className)}
        />
    ),
);
MenuItem.displayName = "MenuItem";

export interface MenuCheckboxItemProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.CheckboxItem> {
    inset?: boolean;
    "data-slot"?: string;
}
export const MenuCheckboxItem = React.forwardRef<HTMLDivElement, MenuCheckboxItemProps>(
    ({ className, inset = false, "data-slot": dataSlot = "menu-checkbox-item", children, ...props }, ref) => (
        <DropdownMenuPrimitive.CheckboxItem
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.menuItem, inset && styles.menuItemInset, className)}
        >
            {children}
        </DropdownMenuPrimitive.CheckboxItem>
    ),
);
MenuCheckboxItem.displayName = "MenuCheckboxItem";

export interface MenuRadioItemProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.RadioItem> {
    inset?: boolean;
    "data-slot"?: string;
}
export const MenuRadioItem = React.forwardRef<HTMLDivElement, MenuRadioItemProps>(
    ({ className, inset = false, "data-slot": dataSlot = "menu-radio-item", children, ...props }, ref) => (
        <DropdownMenuPrimitive.RadioItem
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.menuItem, inset && styles.menuItemInset, className)}
        >
            {children}
        </DropdownMenuPrimitive.RadioItem>
    ),
);
MenuRadioItem.displayName = "MenuRadioItem";

export type MenuItemIndicatorProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.ItemIndicator> & OverlayDataSlotProps;
export const MenuItemIndicator = React.forwardRef<HTMLSpanElement, MenuItemIndicatorProps>(
    ({ className, "data-slot": dataSlot = "menu-item-indicator", ...props }, ref) => (
        <DropdownMenuPrimitive.ItemIndicator
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.menuItemIndicator, className)}
        />
    ),
);
MenuItemIndicator.displayName = "MenuItemIndicator";

export type MenuLabelProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Label> & OverlayDataSlotProps;
export const MenuLabel = React.forwardRef<HTMLDivElement, MenuLabelProps>(
    ({ className, "data-slot": dataSlot = "menu-label", ...props }, ref) => (
        <DropdownMenuPrimitive.Label {...props} ref={ref} data-slot={dataSlot} className={cx(styles.menuLabel, className)} />
    ),
);
MenuLabel.displayName = "MenuLabel";

export type MenuSeparatorProps = React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.Separator> & OverlayDataSlotProps;
export const MenuSeparator = React.forwardRef<HTMLDivElement, MenuSeparatorProps>(
    ({ className, "data-slot": dataSlot = "menu-separator", ...props }, ref) => (
        <DropdownMenuPrimitive.Separator {...props} ref={ref} data-slot={dataSlot} className={cx(styles.menuSeparator, className)} />
    ),
);
MenuSeparator.displayName = "MenuSeparator";

export interface MenuSubTriggerProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubTrigger> {
    inset?: boolean;
    "data-slot"?: string;
}
export const MenuSubTrigger = React.forwardRef<HTMLDivElement, MenuSubTriggerProps>(
    ({ className, inset = false, "data-slot": dataSlot = "menu-sub-trigger", ...props }, ref) => (
        <DropdownMenuPrimitive.SubTrigger
            {...props}
            ref={ref}
            data-slot={dataSlot}
            className={cx(styles.menuSubTrigger, inset && styles.menuItemInset, className)}
        />
    ),
);
MenuSubTrigger.displayName = "MenuSubTrigger";

export interface MenuSubContentProps extends React.ComponentPropsWithoutRef<typeof DropdownMenuPrimitive.SubContent> {
    "data-slot"?: string;
}
export const MenuSubContent = React.forwardRef<HTMLDivElement, MenuSubContentProps>(
    ({ className, sideOffset = 4, collisionPadding = 8, "data-slot": dataSlot = "menu-sub-content", ...props }, ref) => (
        <DropdownMenuPrimitive.Portal>
            <DropdownMenuPrimitive.SubContent
                {...props}
                ref={ref}
                sideOffset={sideOffset}
                collisionPadding={collisionPadding}
                data-slot={dataSlot}
                className={cx(styles.menuContent, className)}
            />
        </DropdownMenuPrimitive.Portal>
    ),
);
MenuSubContent.displayName = "MenuSubContent";

export interface MenuShortcutProps extends React.ComponentPropsWithoutRef<"span">, OverlayDataSlotProps {}
export const MenuShortcut = React.forwardRef<HTMLSpanElement, MenuShortcutProps>(
    ({ className, "data-slot": dataSlot = "menu-shortcut", ...props }, ref) => (
        <span {...props} ref={ref} data-slot={dataSlot} className={cx(styles.menuShortcut, className)} />
    ),
);
MenuShortcut.displayName = "MenuShortcut";
