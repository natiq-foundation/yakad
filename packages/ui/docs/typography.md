# YAKAD Typography

`Typography` is the single public text component. It maps Material 3 typography tokens to semantic HTML internally, so application code does not need to write `h1`, `h2`, `p`, or `span` elements.

## Material 3 variants

| Variant | Material 3 role | Semantic element |
| --- | --- | --- |
| `display-large` | Display Large | `as` required |
| `display-medium` | Display Medium | `as` required |
| `display-small` | Display Small | `as` required |
| `headline-large` | Headline Large | `as` required |
| `headline-medium` | Headline Medium | `as` required |
| `headline-small` | Headline Small | `as` required |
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

The `as` prop sets the semantic element without changing the selected typography role. It is required for `display-*` and `headline-*`, because those roles do not pick a heading on their own. Pass `as="h1"` (or another heading) when the text belongs in the document outline, or `as="p"` when it should stay out of the outline. Other variants keep a default element, and `as` can still override it.

`as` is limited to supported text semantics (`h1`-`h6`, `p`, `span`, `strong`, `em`, `label`, and `blockquote`); arbitrary element names are not accepted.

Typography does not accept DOM event handlers (`onClick`, `onFocus`, and the rest of `React.DOMAttributes`). It is presentational text.

## Examples

```tsx
import { Typography } from "@yakad/ui";

<Typography variant="h1">Dashboard</Typography>
<Typography variant="h2">Overview</Typography>
<Typography variant="body-large">A descriptive paragraph.</Typography>
<Typography variant="label-medium" color="muted">Account name</Typography>
<Typography variant="headline-large" as="h1" emphasized>
    Expressive heading
</Typography>
<Typography variant="body-small" maxLines={2}>
    Supporting text that is clamped to two lines.
</Typography>
```

## Props

- `variant`: one of the 15 Material 3 typography styles or `h1`-`h6`. Defaults to `body-medium`.
- `as`: required for `display-*` and `headline-*`. Optional constrained semantic element override for every other variant.
- `emphasized`: uses the matching YAKAD emphasized typography token.
- `color`: `default`, `primary`, `secondary`, `tertiary`, `error`, `muted`, or `inverse`.
- `align`: `start`, `center`, `end`, or `justify`.
- `truncate`: single-line ellipsis.
- `maxLines`: multi-line clamp when `truncate` is false.
- `fontAxes`: optional variable-font `width`, `grade`, and `opticalSize` axes; only use axes supported by the configured font.
- Standard accessible text attributes, `className`, and `style` are forwarded. Neither `className` nor `style` is required. DOM event handlers are omitted.

Example variable-font usage:

```tsx
<Typography
    variant="headline-large"
    as="h1"
    emphasized
    fontAxes={{ width: 105, grade: 20, opticalSize: 32 }}
>
    Expressive heading
</Typography>
```

Typography tokens are sourced from `Theme/typography`. The component uses the generated `--md-sys-typescale-*` and `--md-sys-typescale-emphasized-*` variables, with the TypeScript token values as fallbacks.
