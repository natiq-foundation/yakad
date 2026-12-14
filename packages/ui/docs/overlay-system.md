# YAKAD Overlay System

The overlay family is built on Radix UI for focus management, keyboard interaction, dismissal behavior, ARIA semantics, and portal lifecycle. YAKAD owns the visual layer through CSS Modules and Material 3 semantic tokens.

## Components

- `Dialog`: modal dialog for forms, details, and focused tasks.
- `AlertDialog`: interruptive confirmation that requires an explicit action or cancellation.
- `Popover`: anchored floating content.
- `Menu`: dropdown menu with items, checkbox items, radio items, labels, separators, and submenus.
- `Tooltip`: short contextual help for a trigger.
- `BottomSheet`: modal sheet that enters from the bottom and respects mobile safe areas.

All overlay content components create their own Radix portal. Consumers do not need to add a portal, overlay, `div`, `button`, or styling class just to use the component.

## Dialog

```tsx
import { Typography } from "@yakad/ui";
import {
    Button,
    Dialog,
    DialogTrigger,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogFooter,
    DialogClose,
} from "@yakad/ui/client";

<Dialog>
    <DialogTrigger asChild>
        <Button>Open dialog</Button>
    </DialogTrigger>
    <DialogContent>
        <DialogHeader>
            <DialogTitle>Update profile</DialogTitle>
            <DialogDescription>Review the changes before saving.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
            <DialogClose asChild>
                <Button variant="text">Cancel</Button>
            </DialogClose>
            <Button>Save changes</Button>
        </DialogFooter>
    </DialogContent>
</Dialog>
```

`DialogContent` renders the portal and scrim. `DialogTitle` and `DialogDescription` should be included to provide the accessible name and description.

## Alert dialog

```tsx
<AlertDialog>
    <AlertDialogTrigger asChild>
        <Button variant="outlined">Delete item</Button>
    </AlertDialogTrigger>
    <AlertDialogContent>
        <AlertDialogHeader>
            <AlertDialogTitle>Delete this item?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction>Delete</AlertDialogAction>
        </AlertDialogFooter>
    </AlertDialogContent>
</AlertDialog>
```

## Popover

```tsx
<Popover>
    <PopoverTrigger asChild>
        <Button variant="outlined">Options</Button>
    </PopoverTrigger>
    <PopoverContent side="bottom" align="start">
        <Typography variant="body-medium">Popover content</Typography>
    </PopoverContent>
</Popover>
```

## Menu

```tsx
<Menu>
    <MenuTrigger asChild>
        <Button variant="tonal">Actions</Button>
    </MenuTrigger>
    <MenuContent>
        <MenuLabel>Account</MenuLabel>
        <MenuItem>Profile</MenuItem>
        <MenuItem>Settings</MenuItem>
        <MenuSeparator />
        <MenuItem>Sign out</MenuItem>
    </MenuContent>
</Menu>
```

Checkbox and radio items use `MenuCheckboxItem`, `MenuRadioGroup`, `MenuRadioItem`, and `MenuItemIndicator`. Submenus use `MenuSub`, `MenuSubTrigger`, and `MenuSubContent`.

## Tooltip

Mount one `TooltipProvider` near the application root to configure shared delay behavior.

```tsx
<TooltipProvider delayDuration={500}>
    <Tooltip>
        <TooltipTrigger asChild>
            <Button variant="text">Help</Button>
        </TooltipTrigger>
        <TooltipContent>Additional information</TooltipContent>
    </Tooltip>
</TooltipProvider>
```

## Bottom sheet

```tsx
<BottomSheet>
    <BottomSheetTrigger asChild>
        <Button>Open details</Button>
    </BottomSheetTrigger>
    <BottomSheetContent size="large">
        <BottomSheetHandle />
        <BottomSheetHeader>
            <BottomSheetTitle>Details</BottomSheetTitle>
            <BottomSheetDescription>More information about this item.</BottomSheetDescription>
        </BottomSheetHeader>
        <BottomSheetFooter>
            <BottomSheetClose asChild>
                <Button variant="text">Close</Button>
            </BottomSheetClose>
        </BottomSheetFooter>
    </BottomSheetContent>
</BottomSheet>
```

`size` accepts `small`, `medium`, `large`, or `full`. `dismissible={false}` prevents Escape and outside-interaction dismissal. The handle is decorative; it does not claim drag-to-dismiss behavior.

## SSR and styling

Overlay components are Client Components because they manage interactive state, focus, events, and portal behavior. They can be imported and rendered from a Next.js Server Component tree as client boundaries. Keep the application stylesheet import in the app entry point and do not access `window` or `document` from consumer render code.

No consumer `className` or `style` is required. Optional class names remain available for intentional customization. The default appearance uses Material 3 semantic color, shape, elevation, and motion tokens, including reduced-motion and forced-colors fallbacks.
