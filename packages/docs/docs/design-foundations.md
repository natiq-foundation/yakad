# YAKAD Design Foundations — Phase 2

Phase 2 completes the reusable Material 3 Expressive foundation tokens and adds YAKAD
implementation helpers. Existing public token names and baseline values are preserved unless
noted below.

## Color

- `@yakad/ui` uses the 2025 Material Color Utilities `SchemeExpressive` as its default dynamic
  color scheme.
- Light and dark schemes are generated from the same seed color and expose the same semantic
  role names.
- `ThemeProvider`, `ThemeScript`, and `getThemeInitScript` support the same seed color, scheme,
  contrast, and platform options so the first paint and hydrated theme stay aligned.
- Components should consume semantic roles such as `primary`, `onPrimary`, `surfaceContainer`,
  `onSurface`, `outline`, and `error`. Surface color comes from the surface-container roles.
  `surfaceTint` remains a generated role.
- Scheme choices are `expressive`, `tonal-spot`, `vibrant`, `neutral`, `content`, `fidelity`,
  `monochrome`, `rainbow`, and `fruit-salad`. Contrast is -1–1. Platform is `phone` or `watch`.
  The default remains expressive, standard contrast, and phone.

## Typography

- The 15 baseline Material type styles and 15 emphasized companion styles remain available.
- `@yakad/ui` ships Roboto Flex and preloads the Latin file from `YakadDocument` and `YakadThemeHead`.
  `--md-ref-typeface-brand` is `Roboto Flex` and `--md-ref-typeface-plain` is `Roboto Flex Text`.
  Both stacks add `Noto Sans Arabic` for Arabic and Persian, because Roboto Flex has no glyphs
  in that script. `wdth`, `GRAD`, and `opsz` render on Roboto Flex. Noto Sans Arabic renders
  weight and width for Arabic and Persian.
- Emphasized styles set the Material variable axes `wdth` 100 and `GRAD` 0, in addition to weight.
- `Typography` can opt into variable-font width (`wdth`), grade (`GRAD`), and optical-size
  (`opsz`) axes through its `fontAxes` prop.
- Variable-font axes are opt-in hints. A font must expose the requested axis; unsupported axes
  are ignored by the font renderer.
- Weight continues to be controlled by the type-scale `font-weight` token to avoid competing
  `font-weight` and `wght` settings.
- `font-optical-sizing: auto` is enabled by default for text when the selected font supports it.

Example:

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

## Shape

- The Material corner scale remains available through `shapeTokens` and generated
  `--md-sys-shape-corner-*` variables.
- `shapeMorphTokens` defines control, container, and navigation state changes. Toggle
  buttons and floating action buttons use the control preset, interactive cards use the
  container preset, and the navigation-bar indicator uses the navigation preset.
- `resolveShapeMorph(preset, state)` returns the generated CSS custom property for a state.

## Motion

- `motionScheme` defaults to `expressive`; `motionSchemeTokens` also exposes the `standard`
  preset. `getMotionTokens` reads either preset without accessing browser APIs.
- `resolveSpringConfig` combines the selected speed/property preset with validated spring
  defaults and optional overrides. The existing token field `damping` is interpreted as a
  dimensionless damping ratio.
- `simulateSpring` is a deterministic, browser-independent spring simulator. It returns
  normalized keyframe offsets and values that can be consumed by Web Animations or another
  client-side animation runtime.
- The theme generator samples those springs into CSS `linear()` timing functions.
  `--md-sys-motion-easing-emphasized` is the expressive effects spring, so it is not a copy
  of standard easing. Press, expand, and container shape changes use
  `--yakad-motion-spring-spatial-duration` and `--yakad-motion-spring-spatial-easing`.
- CSS duration tokens remain available for color and opacity transitions.
- Global CSS honors `prefers-reduced-motion` by collapsing animation and transition duration
  before any spring curve runs.

## Elevation

- Elevation levels preserve the existing 0, 1, 3, 6, 8, and 12 dp values.
- Shadow colors now resolve through the semantic `--md-sys-color-shadow` role instead of a fixed
  black value, so custom color schemes can theme shadows consistently.
- `elevationSurfaceRoles` is a YAKAD-recommended surface progression, not a normative one-to-one
  Material mapping. Components may choose another surface role where appropriate.

## Density and spacing

- Existing spacing tokens and values are unchanged.
- `densityTokens` provides YAKAD presets (`compact`, `comfortable`, `spacious`) and a bounded
  numeric scale from -3 to 3. The four-pixel density unit is an implementation extension, not a
  claim that Material 3 defines one global density scale.
- `List` consumes `--yakad-density-presets-*` and `--yakad-density-unit`. Other components
  stay at their own size until their token contract reads the same variables.

## Adaptive window classes

`getWindowWidthSizeClass` and `getWindowHeightSizeClass` classify the available application
window, not the physical device. Width and height are classified independently. The helpers are
pure functions and do not read browser globals.

The theme generator writes one media-query sheet from `layoutTokens.breakpoint`. Layout
components read `--yakad-window-*` with container style queries, so a breakpoint token change
moves every window class together.

## Generated token variables

The theme generator emits the foundation variables during `npm run build`:

- `--md-sys-color-*`
- `--md-sys-typescale-*` and `--md-sys-typescale-emphasized-*`. `*-font` is a `font` shorthand (weight, size, line-height, family). `*-family` is only the family, for `font-family`. Letter-spacing stays on `*-tracking`.
- `--md-sys-shape-corner-*` and `--yakad-shape-morph-*`
- `--md-sys-elevation-*` and `--yakad-elevation-*`
- `--yakad-motion-*`, `--yakad-motion-scheme-*`, `--md-sys-motion-*`, and `--yakad-motion-spring-*`
- `--md-sys-state-*`
- `--yakad-spacing-*`, `--yakad-density-*`, and `--yakad-layout-*`
- `--yakad-typography-axis-*`

Consumers should use YAKAD components and tokens rather than defining component-specific visual
values independently.
