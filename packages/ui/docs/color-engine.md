# YAKAD color engine (Phase 02)

The default remains `#6750A4`, Expressive, standard contrast, Material Color Utilities 2025 spec, phone platform. The platform is an algorithm parameter, not a responsive viewport selection. The supported scheme names are `expressive`, `tonal-spot`, `vibrant`, and `neutral`.

```tsx
import "@yakad/ui/styles.css";
import { ThemeProvider } from "@yakad/ui";

<ThemeProvider defaultTheme="system" seedColor="#006B5F" colorScheme="vibrant" contrastLevel={0.5}>
  <App />
</ThemeProvider>
```

Color props are controlled by the parent. Changing them re-generates the active light/dark scheme. Only theme mode is persisted by the provider. Use app state/storage for color preferences. One provider per document; nested color scopes are not supported.

`seedColor` accepts six-digit opaque hexadecimal sRGB values, with or without `#`. `contrastLevel` is 0–1 (standard to high). Invalid inputs throw. Defaults leave the package CSS and application overrides untouched. Custom options temporarily set inline CSS variables on the document root; cleanup restores previous values. The package stylesheet is still required. Color changes may occur after first paint; for fixed custom configuration on SSR, generate `createColorThemeCss(options)` on the server or at build time and load it after the package stylesheet, with the existing theme-init script before first paint. Use the same options on server and client. Observe your CSP when including generated CSS or scripts. This does not read OS wallpaper colors.

`createColorTheme(options)` returns semantic `light` and `dark` roles. `createColorScheme(isDark, options)` exposes the underlying Material scheme. `createTonalPalettes(isDark, options)` exposes reference tones for inspection, not component styling. `createColorVariables(roles)` converts the existing 50 roles to their CSS variable names. Components should use semantic/component tokens, not raw palette tones.

The test suite checks role names, CSS references, default parity, valid inputs, selected on-surface contrast, palette tones, SSR and inline cleanup. This is not a full WCAG certification; real components, states, overlays, focus, and text/background combinations still require browser testing.
