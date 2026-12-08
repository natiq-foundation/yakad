# Expressive Actions & Adaptive Navigation

Phase 6 adds action patterns and responsive navigation composition using YAKAD's Material 3 Expressive token system.

## Toggle buttons

```tsx
<ToggleButtonGroup label="Text formatting" type="multiple" defaultValue={["bold"]}>
  <ToggleButton value="bold">Bold</ToggleButton>
  <ToggleButton value="italic">Italic</ToggleButton>
  <ToggleButton value="underline">Underline</ToggleButton>
</ToggleButtonGroup>
```

A standalone `ToggleButton` supports `pressed`, `defaultPressed`, and `onPressedChange`. Group members should provide a stable `value`.

## Floating action buttons

```tsx
<FloatingActionButton aria-label="Create item">＋</FloatingActionButton>

<ExtendedFloatingActionButton icon="＋">
  Create item
</ExtendedFloatingActionButton>
```

`FloatingActionButton` supports `primary`, `surface`, `secondary`, and `tertiary` variants and small, medium, and large sizes. Extended FABs use a visible text label.

## FAB menus and split buttons

`FabMenu`, `FabMenuTrigger`, `FabMenuContent`, and `FabMenuItem` are aliases over the accessible YAKAD Menu primitives. Use `FabMenuTrigger` with `asChild` and a `FloatingActionButton`:

```tsx
<FabMenu>
  <FabMenuTrigger asChild>
    <FloatingActionButton aria-label="Create">＋</FloatingActionButton>
  </FabMenuTrigger>
  <FabMenuContent>
    <FabMenuItem onSelect={createTask}>Task</FabMenuItem>
    <FabMenuItem onSelect={createEvent}>Event</FabMenuItem>
  </FabMenuContent>
</FabMenu>
```

`SplitButton` accepts a primary action through `onAction` and menu options through `menuItems`:

```tsx
<SplitButton
  menuLabel="More save options"
  onAction={save}
  menuItems={<MenuItem onSelect={saveAs}>Save as…</MenuItem>}
>
  Save
</SplitButton>
```

## Toolbars

`Toolbar`, `FloatingToolbar`, and `DockedToolbar` require an accessible `label`. Arrow keys move focus between enabled `ToolbarButton` children (with RTL-aware horizontal direction); Home and End move to the first and last item. Icon-only toolbar buttons should provide an `aria-label`.

## Carousel

```tsx
<Carousel label="Featured projects">
  <CarouselPrevious />
  <CarouselContent>
    <CarouselItem size="medium">...</CarouselItem>
    <CarouselItem size="medium">...</CarouselItem>
  </CarouselContent>
  <CarouselNext />
  <CarouselIndicators />
</Carousel>
```

The carousel uses native scrolling and CSS scroll snapping. It respects reduced-motion preferences and does not require browser APIs during server rendering.

## Adaptive navigation

`NavigationSuite` requires a compact slot and accepts optional medium, expanded, large, and extra-large slots. CSS selects compact below 600px, medium from 600px, expanded from 840px, large from 1200px, and extra-large from 1600px. If a larger slot is omitted, the last supplied layout remains visible. It does not read the viewport during render, so server markup is deterministic.

```tsx
<NavigationSuite
  compact={<NavigationBar aria-label="Primary">...</NavigationBar>}
  medium={<NavigationRail label="Primary" size="compact">...</NavigationRail>}
  expanded={<NavigationRail label="Primary" size="wide">...</NavigationRail>}
/>
```

NavigationRail supports `compact`, `standard`, and `wide` widths. ShortNavigationBar is a 56px NavigationBar preset. NavigationBar supports `labelVisibility="always" | "selected" | "never"`; visually hidden labels remain available to assistive technology.

## Flexible app bar

`FlexibleAppBar` supports a headline, optional subtitle, leading content, actions, controlled or uncontrolled collapsed state, and optional scroll tracking. It can be sticky without requiring consumer styles.

All components use package-owned styles and generated Material semantic tokens. Consumer `className` and `style` props are optional escape hatches, not requirements.
