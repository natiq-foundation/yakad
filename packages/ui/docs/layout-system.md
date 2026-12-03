# YAKAD Layout System

The layout components are built on the five Material adaptive window-width classes:

| Class | Minimum width | Default grid columns |
| --- | ---: | ---: |
| compact | 0px | 4 |
| medium | 600px | 8 |
| expanded | 840px | 12 |
| large | 1200px | 12 |
| extraLarge | 1600px | 12 |

These classes describe the available application window, not a physical device category.

## Container

`Container` remains a `div` and keeps the existing `centered` and `maxWidth` props. `maxWidth`, `paddingInline`, and `paddingBlock` can now accept responsive maps:

```tsx
<Container
  maxWidth={{ compact: "100%", expanded: "72rem", extraLarge: "88rem" }}
  paddingInline={{ compact: "small", medium: "large" }}
>
  {children}
</Container>
```

Spacing aliases resolve through the YAKAD spacing tokens. CSS lengths such as `1.5rem`, `24px`, `calc(...)`, and numeric pixel values are also accepted.

## Flex

`Row` and `Stack` preserve their existing API. They additionally support responsive `gap`, `rowGap`, and `columnGap`, plus `inline`, `grow`, `shrink`, and `basis`:

```tsx
<Row gap={{ compact: "small", expanded: "large" }} wrap grow={1}>
  {children}
</Row>
```

## Grid

`Grid` defaults to 4, 8, 12, 12, and 12 columns across the five window classes. The `columns` prop can override those values. `GridItem` accepts a scalar span or a responsive span map:

```tsx
<Grid columns={{ compact: 2, medium: 6, expanded: 12 }} gap="large">
  <GridItem span={{ compact: 2, medium: 3, expanded: 6 }}>...</GridItem>
  <GridItem span={{ compact: 2, medium: 3, expanded: 6 }}>...</GridItem>
</Grid>
```

For content-driven layouts, pass `minColumnWidth` to enable `auto-fit`:

```tsx
<Grid minColumnWidth="18rem" gap="large">
  {children}
</Grid>
```

When `minColumnWidth` is set, it takes precedence over explicit `columns` because the grid uses CSS Grid `auto-fit`.

## Main

`Main` remains a semantic `<main>` element and supports responsive `gap` values.

## Compatibility

Existing scalar spacing props, `GridItem span={number}`, `Container maxWidth`, `Row`, `Stack`, and `Main` usages remain supported. Responsive object keys are `compact`, `medium`, `expanded`, `large`, and `extraLarge`.

## Footer

`Footer` preserves its current position and scroll behavior props. Its `gap`, `paddingInline`, `paddingBlock`, and `contentMaxWidth` now accept responsive values, allowing the footer content to align with page containers at each adaptive width.
