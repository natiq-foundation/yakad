# Existing component refactoring

Phase 3 standardizes the existing YAKAD components on CSS Modules, Material 3
semantic color and typography tokens, and consistent ref forwarding. Consumers
should not need to supply `className` or `style` to obtain a complete default
presentation.

## Avatar

`Avatar`, `AvatarImage`, and `AvatarFallback` use `Avatar.module.css`.

```tsx
<Avatar size="large" shape="rounded">
    <AvatarImage src="/profile.webp" alt="Profile" />
    <AvatarFallback>YA</AvatarFallback>
</Avatar>
```

Supported sizes are `extraSmall`, `small`, `medium`, `large`, and `extraLarge`.
`default` remains as a deprecated alias for `medium`. Shapes are `circular`,
`rounded`, and `square`.

## Input and Label

`TextField` is the text-entry component. `Input` remains a server-compatible
forwarded native input and is deprecated. It supports `outlined` and `filled`
variants. `size` uses `extraSmall`, `small`, `medium`, `large`, and
`extraLarge`. `boxSize` and the value `normal` remain as aliases of `size` and
`medium`.

`Label` uses the package typography tokens and supports `small`, `medium`, and
`large` sizes plus a disabled presentation state.

## Table

`DataTable` is the table component. The low-level `Table` parts remain exported
and deprecated. `Table` keeps `className` on the native table;
`containerClassName` customizes the horizontal overflow container. The optional
`containerLabel` makes that scroll container a named region. Set
`containerMaxHeight` to create a vertically scrollable region; combine it with
`stickyHeader` to keep column headers visible while scrolling.

```tsx
<Table containerLabel="Recent orders" stickyHeader size="medium">
    <TableHeader>
        <TableRow>
            <TableHead>Order</TableHead>
            <TableHead>Status</TableHead>
        </TableRow>
    </TableHeader>
    <TableBody>{/* rows */}</TableBody>
</Table>
```

## Divider and Hr

`Divider` supports `solid`, `dotted`, `dashed`, and `shortLine` variants in
horizontal and vertical orientations. `Hr` is no longer exported from the
package entry. Use `Divider`.

## SvgIcon

`SvgIcon` forwards its ref to an inline `span` wrapper. `size` is optional and
uses rem units; the default is 1.5rem. SVG artwork remains caller-provided.

## TextField accessibility

When supporting text is rendered, `TextField` connects it through
`aria-describedby`. When the field is invalid, it also sets
`aria-errormessage`. Read-only state is exposed as a data attribute for styling.

## Styling contract

The Avatar, Input, Label, Table, and SvgIcon components no longer use utility
class strings. `clsx`, `tailwind-merge`, and unused Radix Navigation Menu and Separator
runtime dependencies were removed from `@yakad/ui`. Optional class and style
extension props remain available where already part of a component's public API;
they are not required for normal use.
