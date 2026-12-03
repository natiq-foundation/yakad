# Application Layout

Yakad's application-layout layer composes the existing layout primitives and Material 3 navigation patterns. It does not impose routing or application state management.

## PageShell

`PageShell` provides named header, navigation, main-content, and footer regions. Use `navigationPlacement="start"` or `"end"` to choose the logical side; the layout respects the document's writing direction.

```tsx
<PageShell
  header={<AppBar headline="Workspace" />}
  navigation={<NavigationRail label="Primary navigation">...</NavigationRail>}
  mainProps={{ id: "main-content" }}
>
  <Dashboard />
</PageShell>
```

## NavigationRail

`NavigationRail` is a persistent, compact navigation region. Its children are `NavigationBarItem` elements, and it accepts optional header and footer content. Always provide an accessible `label`.

## NavigationDrawer

`NavigationDrawer` is a controlled modal navigation surface implemented with the native HTML dialog top layer. Native dialog behavior supplies modal focus containment, Escape dismissal, and focus restoration. Control it with `open` and `onOpenChange`; give it a meaningful `title`.

```tsx
const [open, setOpen] = useState(false);

<NavigationDrawer
  open={open}
  onOpenChange={setOpen}
  title="Navigation"
  side="start"
  size="medium"
>
  <NavigationLinks />
</NavigationDrawer>
```

The `side` prop uses logical `start` and `end`, so placement follows RTL/LTR direction.

## AppBar scroll elevation

`AppBar` retains the controlled `scrolled` prop. To derive the scrolled state from a scroll source, use `trackScroll`; the default source is `window`, and `scrollTarget` can provide a scrollable element. `scrollThreshold` defaults to zero pixels.

```tsx
<AppBar headline="Workspace" trackScroll scrollThreshold={8} />
```

For nested scroll containers, pass the element as `scrollTarget`. The scroll listener is passive and is removed when the component unmounts or tracking is disabled.
