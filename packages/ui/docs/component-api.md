# YAKAD Component API Contract

This contract applies to all public components and is introduced with Phase 1.

## Public API

1. Export each public component and its prop types from a stable package entry point.
2. Provide sensible Material 3 Expressive defaults. A consumer must not need to pass `className` or `style` for correct baseline rendering.
3. Keep `className` and `style` optional where a native styling escape hatch is useful; do not require consumers to use them.
4. Use named, typed props for common behavior instead of requiring arbitrary CSS.
5. Prefer semantic component names and semantic HTML output.
6. Forward refs for components whose underlying DOM node is a meaningful integration target.
7. Preserve existing public props when adding aliases or replacing internals; document any breaking change before release.
8. Export prop types next to their component exports.

## Styling

- Use CSS Modules for component styles.
- Use YAKAD/Material 3 tokens for color, typography, shape, elevation, spacing, state layers, and motion.
- Use logical CSS properties for RTL compatibility.
- Support the adaptive window-width classes (`compact`, `medium`, `expanded`, `large`, `extraLarge`) when responsive props are applicable.
- Do not require Tailwind or consumer utility classes.

## React and Next.js

- Keep static, deterministic components Server Component compatible.
- Add `use client` only to component entry modules that require state, effects, event handlers, or browser interaction.
- Never access `window`, `document`, `localStorage`, or browser-only APIs during server render.
- Avoid render-time nondeterminism that can cause hydration mismatches.
- Document any callback prop that requires a Client Component caller.

## Accessibility

- Use native semantic elements internally.
- Preserve keyboard interaction, focus visibility, labels, descriptions, and ARIA state.
- Do not add interactive roles to non-interactive layout components.
- Keep focus indicators visible in keyboard navigation and support reduced motion.

## Tests

Every public component should eventually have:

- Type/API tests for its public props and exports.
- Rendering and behavior tests.
- Accessibility and keyboard tests where interactive.
- SSR and hydration coverage when it is expected to render on the server.
- RTL and responsive visual coverage when its layout changes by direction or window class.
