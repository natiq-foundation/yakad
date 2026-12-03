# YAKAD Design Foundations — Phase 03

This phase is additive. Existing baseline typography, shape, elevation, spring-motion,
spacing, and legacy breakpoint values remain available.

## Typography

- The existing 15 baseline Material type styles are unchanged.
- `emphasizedTypographyTokens` adds the 15 M3 Expressive emphasized counterparts.
- Emphasized styles retain the baseline font size and line height to avoid layout reflow.
- CSS variables use `--md-sys-typescale-emphasized-<role>-<size>-<axis>`.

## Motion

- Existing `motionTokens` continue to expose the YAKAD standard/expressive spring physics.
- `motionSystemTokens` adds CSS duration/easing fallbacks for web transitions.
- `prefers-reduced-motion` shortens animations and transitions while preserving state changes.

## Elevation

- Existing level values and shadow strings are unchanged.
- `elevationSurfaceRoles` is a YAKAD-recommended semantic surface progression, not a normative
  one-to-one mapping in Material 3. Individual components may choose other surface roles.

## Spacing

- Existing spacing names and values are unchanged.
- Additional YAKAD spacing steps are additive and are not presented as a fixed Material token scale.

## Adaptive window classes

`getWindowWidthSizeClass` and `getWindowHeightSizeClass` classify the available application
window, not the physical device. Width and height are classified independently. The helpers are
pure functions and do not read browser globals.
