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
| `nav` | `Nav`, or `NavigationSuite` with `NavigationBar`, `NavigationRail`, and `NavigationDrawer` slots |
| `a` | `Link` |
| `img` | `Image` |
| `form` | `Form` |
| `hr` | `Divider` |
| document `html` and `body` outside Next.js App Router | `YakadDocument` |
| App Router pre-paint theme script | `YakadThemeHead` inside the layout's `body` |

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

- Server-compatible: `Typography`, `Link`, `Image`, `Form`, `Box`, `Container`, `Row`, `Column`, `Stack`, `Inline`, `Flex`, `Grid`, `GridItem`, `Center`, `Spacer`, `AspectRatio`, semantic layout components, `Main`, `PageShell`, static `Card`, static `Footer`, and `YakadDocument`.
- `TextField` is the text-entry component. `Input` remains exported and deprecated. `DataTable` is the table component. The low-level `Table` parts remain exported and deprecated. `Hr` is not part of the public entry; use `Divider`.
- `NavigationSuite` is the adaptive navigation API. Import it from `@yakad/ui/client`. Its slots are `bar`, `rail`, and `drawer`, and only the active window slot is mounted.
- Client components: `Button`, `ButtonGroup`, interactive `Card`, `Input`, `TextField`, `Checkbox`, `RadioGroup`, `Label`, `Avatar`, `Divider`, `NavigationBar`, `NavigationSuite`, `AppBar`, hide-on-scroll `Footer`, and `NavigationDrawer`. These components either expose browser event props, compose client-only Radix primitives, or use React state/effects. Static `Card` and `Footer` import from `@yakad/ui`.
- Import server-compatible modules from `@yakad/ui`. Import interactive components and `ThemeProvider` from `@yakad/ui/client`.
- `ThemeProvider` is client-only. `ThemeScript`, `YakadThemeHead`, and `YakadDocument` are server-compatible.
- `useTheme().resolvedTheme` is `"light"` for the default `system` theme until `ready` is true. Do not branch markup on it before `ready`.

A client component can be imported and rendered from a Server Component. Server-to-client props must still be serializable; callback props cannot be passed from a Server Component unless the framework explicitly supports that action pattern.

## Next.js App Router

The root layout owns `html` and `body`. `YakadThemeHead` supplies the font preload and the pre-paint theme script, which React 19 hoists into `head`. `YakadDocument` is the document shell for hosts that are not the App Router; its `head` and optional title would race the Metadata API.

```tsx
import type { ReactNode } from "react";
import { YakadThemeHead } from "@yakad/ui";
import "@yakad/ui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="fa" dir="rtl" suppressHydrationWarning>
            <body>
                <YakadThemeHead />
                {children}
            </body>
        </html>
    );
}
```

Keep Next.js metadata in the framework's `metadata` or `generateMetadata` export. Import the YAKAD stylesheet once from the application root. The theme bootstrap is enabled by default; disable it with `themeScript={false}` only when the application manages pre-paint theme initialization itself.

## Accessibility and semantics

- Use `Typography` heading variants in a meaningful document outline; do not choose a heading level only for its visual size.
- Give each navigation landmark an accessible name when the page contains more than one navigation landmark.
- Use `Section`, `Article`, `Header`, `Aside`, and `Nav` according to their semantic purpose, not merely for styling.
- Layout primitives must preserve keyboard behavior and must not add interactive semantics to non-interactive content.
