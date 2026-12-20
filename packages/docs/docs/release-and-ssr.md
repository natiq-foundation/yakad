# Release and SSR checklist

## Supported package entry points

- `@yakad/ui` is the server entry: document helpers, typography, layout, tokens, and other modules that do not use client state.
- `@yakad/ui/client` is the client entry: interactive components and `ThemeProvider`. A Server Component imports it when it renders a client component. Importing `@yakad/ui` does not pull that client graph.
- `@yakad/ui/styles.css` is the public global stylesheet entry point.
- Component CSS Modules are copied into `dist` by the package build and remain
  available to application bundlers through the compiled component imports.

## Build and stylesheet generation

Run `npm run build`. Color and theme generation write these files next to the
foundation sheets, using the same `Theme` directory casing the rest of the
package uses:

- `src/Theme/css/colors.css`
- `src/Theme/css/theme.css`

The CSS copy step publishes that directory as `dist/Theme/css`. `styles.css`
is a stable package entry (`@import "./dist/Theme/css/index.css"`) and is not
rewritten by the generator. Import `@yakad/ui/styles.css` once in the
application root.

## React and Next.js SSR

`YakadDocument` is for shells that are not the Next.js App Router. It renders
`html`, `head`, and `body`, including an optional title and description.

In the App Router, the root layout keeps `html` and `body`. Render
`YakadThemeHead` inside `body` (React 19 hoists its link and script into
`head`) and keep route metadata in the framework's `metadata` export. Do not
also render `YakadDocument` there: its `head`, `title`, and description meta
race that API.

```tsx
import type { ReactNode } from "react";
import { YakadThemeHead } from "@yakad/ui";
import "@yakad/ui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <html lang="en" dir="ltr" suppressHydrationWarning>
            <body>
                <YakadThemeHead />
                {children}
            </body>
        </html>
    );
}
```

`useTheme().resolvedTheme` reports `"light"` for the default `system` theme
until `ready` is true. Do not branch markup on `resolvedTheme` before `ready`.

Interactive components own their client boundaries. Import them from
`@yakad/ui/client` so a server module does not load the client graph.

## Quality gate

Before publishing, run:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run pack:check
```

`npm run pack:check` uses `npm pack --dry-run --ignore-scripts`; it previews the
package contents and does not publish to the registry.

## Release safety

- Confirm the package version and changelog before publishing.
- Confirm `dist/index.js`, `dist/index.d.ts`, `dist/client.js`, `dist/client.d.ts`,
  and `styles.css` exist after build.
- Confirm `npm pack --dry-run` includes `dist`, `styles.css`, README, LICENSE,
  and docs.
- Test installation in a separate React 19 / Next.js App Router consumer app.
