# YAKAD Zero-HTML Public API

## Principle

Application code built with YAKAD should compose YAKAD components instead of writing native HTML elements directly. This is a public-API rule, not a restriction on the implementation: YAKAD components use semantic HTML internally so the browser and assistive technologies receive correct DOM semantics.

Examples of the intended public API:

| Avoid in application JSX | Use YAKAD |
| --- | --- |
| `div` | `Box`, `Container`, `Row`, `Column`, `Stack`, `Grid`, `GridItem` |
| `h1` through `h6` | `Typography` with `variant="h1"` through `variant="h6"` |
| `p`, `span`, `strong`, `em` | `Typography` with a typography variant and, when needed, its constrained `as` prop |
| `section` | `Section` |
| `article` | `Article` |
| `header` | `Header` or `AppBar` |
| `aside` | `Aside` or `NavigationRail` |
| `nav` | `Nav` or `NavigationBar` |
| document `html` and `body` | `YakadDocument` |

## Styling contract

- A consumer must not need to provide `className` or `style` for a component to render correctly.
- `className` and `style` remain optional escape hatches for application-specific integration; they are never required for the component's baseline appearance or layout.
- Component defaults are implemented by YAKAD CSS Modules and design tokens.
- Spacing and sizing props should use YAKAD spacing aliases or responsive values where the component exposes them.
- Components must not require Tailwind CSS or consumer-authored utility classes.
- Component visual values belong to the Material 3 Expressive token system. A component must not introduce arbitrary brand colors, shape, elevation, or motion values.

## Server and client boundaries

Server-compatible components must not read browser globals during render and must not declare `use client` unless they require client-only behavior. Components using state, effects, event-driven browser APIs, or refs tied to browser interactions must declare a client boundary at the component entry file.

Current boundary contract:

- Server-compatible: `Typography`, `Box`, `Container`, `Row`, `Column`, `Stack`, `Inline`, `Flex`, `Grid`, `GridItem`, `Center`, `Spacer`, `AspectRatio`, semantic layout components, `Main`, `PageShell`, and `YakadDocument`.
- Client components: `Button`, `ButtonGroup`, `Card`, `Input`, `TextField`, `Checkbox`, `RadioGroup`, `Label`, `Avatar`, `Divider`, `NavigationBar`, `AppBar`, `Footer`, and `NavigationDrawer`. These components either expose browser event props, compose client-only Radix primitives, or use React state/effects.
- `ThemeProvider` is client-only. `ThemeScript` and `YakadDocument` are server-compatible.

A client component can be imported and rendered from a Server Component. Server-to-client props must still be serializable; callback props cannot be passed from a Server Component unless the framework explicitly supports that action pattern.

## Next.js App Router

`YakadDocument` provides the root `html` and `body` elements without requiring the application author to write those tags. Example:

```tsx
import { YakadDocument } from "@yakad/ui";
import type { ReactNode } from "react";
import "@yakad/ui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <YakadDocument lang="fa" dir="rtl">
            {children}
        </YakadDocument>
    );
}
```

Keep Next.js metadata in the framework's `metadata` or `generateMetadata` export. Import the YAKAD stylesheet once from the application root. The theme bootstrap is enabled by default; disable it with `themeScript={false}` only when the application manages pre-paint theme initialization itself.

## Accessibility and semantics

- Use `Typography` heading variants in a meaningful document outline; do not choose a heading level only for its visual size.
- Give each navigation landmark an accessible name when the page contains more than one navigation landmark.
- Use `Section`, `Article`, `Header`, `Aside`, and `Nav` according to their semantic purpose, not merely for styling.
- Layout primitives must preserve keyboard behavior and must not add interactive semantics to non-interactive content.
