# YAKAD Typography

`Typography` is the single public text component. It maps Material 3 typography tokens to semantic HTML internally, so application code does not need to write `h1`, `h2`, `p`, or `span` elements.

## Material 3 variants

| Variant | Material 3 role | Default semantic element |
| --- | --- | --- |
| `display-large` | Display Large | paragraph |
| `display-medium` | Display Medium | paragraph |
| `display-small` | Display Small | paragraph |
| `headline-large` | Headline Large | paragraph |
| `headline-medium` | Headline Medium | paragraph |
| `headline-small` | Headline Small | paragraph |
| `title-large` | Title Large | paragraph |
| `title-medium` | Title Medium | paragraph |
| `title-small` | Title Small | paragraph |
| `body-large` | Body Large | paragraph |
| `body-medium` | Body Medium | paragraph |
| `body-small` | Body Small | paragraph |
| `label-large` | Label Large | span |
| `label-medium` | Label Medium | span |
| `label-small` | Label Small | span |

## Semantic headings

The heading variants map to semantic heading elements and the corresponding Material 3 scale:

| Variant | Semantic element | Typography role |
| --- | --- | --- |
| `h1` | h1 | Headline Large |
| `h2` | h2 | Headline Medium |
| `h3` | h3 | Headline Small |
| `h4` | h4 | Title Large |
| `h5` | h5 | Title Medium |
| `h6` | h6 | Title Small |

The `as` prop can change the semantic element without changing the selected typography role. It is intentionally limited to supported text semantics (`h1`-`h6`, `p`, `span`, `strong`, `em`, `label`, and `blockquote`); arbitrary element names are not accepted.

## Examples

```tsx
import { Typography } from "@yakad/ui";

<Typography variant="h1">Dashboard</Typography>
<Typography variant="h2">Overview</Typography>
<Typography variant="body-large">A descriptive paragraph.</Typography>
<Typography variant="label-medium" color="muted">Account name</Typography>
<Typography variant="headline-large" emphasized>
    Expressive heading
</Typography>
<Typography variant="body-small" maxLines={2}>
    Supporting text that is clamped to two lines.
</Typography>
```

## Props

- `variant`: one of the 15 Material 3 typography styles or `h1`-`h6`. Defaults to `body-medium`.
- `as`: optional constrained semantic element override.
- `emphasized`: uses the matching YAKAD emphasized typography token.
- `color`: `default`, `primary`, `secondary`, `tertiary`, `error`, `muted`, or `inverse`.
- `align`: `start`, `center`, `end`, or `justify`.
- `truncate`: single-line ellipsis.
- `maxLines`: multi-line clamp when `truncate` is false.
- `fontAxes`: optional variable-font `width`, `grade`, and `opticalSize` axes; only use axes supported by the configured font.
- Standard accessible text attributes, `className`, and `style` are forwarded. Neither `className` nor `style` is required.

Example variable-font usage:

```tsx
<Typography
    variant="headline-large"
    emphasized
    fontAxes={{ width: 105, grade: 20, opticalSize: 32 }}
>
    Expressive heading
</Typography>
```

Typography tokens are sourced from `Theme/typography`. The component uses the generated `--md-sys-typescale-*` and `--md-sys-typescale-emphasized-*` variables, with the TypeScript token values as fallbacks.
