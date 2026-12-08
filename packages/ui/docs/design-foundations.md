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
  and contrast options so the first paint and hydrated theme stay aligned.
- Components should consume semantic roles such as `primary`, `onPrimary`, `surfaceContainer`,
  `onSurface`, `outline`, and `error`; they should not sample tonal palettes directly.
- The available `tonal-spot`, `vibrant`, and `neutral` variants are optional theme choices. The
  default remains `expressive`.

## Typography

- The 15 baseline Material type styles and 15 emphasized companion styles remain available.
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
    emphasized
    fontAxes={{ width: 105, grade: 20, opticalSize: 32 }}
>
    Expressive heading
</Typography>
```

## Shape

- The Material corner scale remains available through `shapeTokens` and generated
  `--md-sys-shape-corner-*` variables.
- `shapeMorphTokens` adds optional YAKAD presets for control, container, and navigation state
  changes. These are reusable starting points, not normative shape assignments for every
  Material component.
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
- CSS duration/easing tokens remain available as a fallback for transitions that do not use a
  physics spring.
- Global CSS honors `prefers-reduced-motion`; components must still avoid non-essential motion
  when the user requests reduced motion.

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
- Component phases may opt into density by using the shared variables; density does not change
  component dimensions until a component's own token contract explicitly consumes it.

## Adaptive window classes

`getWindowWidthSizeClass` and `getWindowHeightSizeClass` classify the available application
window, not the physical device. Width and height are classified independently. The helpers are
pure functions and do not read browser globals.

## Generated token variables

The theme generator emits the foundation variables during `npm run build`:

- `--md-sys-color-*`
- `--md-sys-typescale-*` and `--md-sys-typescale-emphasized-*`
- `--md-sys-shape-corner-*` and `--yakad-shape-morph-*`
- `--md-sys-elevation-*` and `--yakad-elevation-*`
- `--yakad-motion-*`, `--yakad-motion-scheme-*`, `--md-sys-motion-*`, and `--yakad-motion-spring-*`
- `--md-sys-state-*`
- `--yakad-spacing-*`, `--yakad-density-*`, and `--yakad-layout-*`
- `--yakad-typography-axis-*`

Consumers should use YAKAD components and tokens rather than defining component-specific visual
values independently.
