# YAKAD UI

Material 3 Expressive UI components and layout primitives for React and Next.js.

```bash
npm install @yakad/ui
```

Import the package stylesheet once from your application entry point:

```tsx
import "@yakad/ui/styles.css";
```

## Zero-HTML public API

Compose application UI with YAKAD components instead of writing raw layout or text elements. YAKAD renders semantic HTML internally.

```tsx
import {
    Container,
    PageShell,
    Section,
    Stack,
    Typography,
} from "@yakad/ui";

export function Page() {
    return (
        <PageShell>
            <Container maxWidth="72rem">
                <Section gap="large">
                    <Stack gap="small">
                        <Typography variant="h1">Welcome</Typography>
                        <Typography variant="body-large">
                            Build pages with YAKAD primitives.
                        </Typography>
                    </Stack>
                </Section>
            </Container>
        </PageShell>
    );
}
```

No consumer-authored `className` or `style` is required. Both remain optional integration escape hatches.

## Next.js App Router

Use `YakadDocument` as the root document wrapper and keep framework metadata in Next.js `metadata` exports:

```tsx
import { YakadDocument } from "@yakad/ui";
import type { ReactNode } from "react";
import "@yakad/ui/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
    return (
        <YakadDocument lang="en" dir="ltr">
            {children}
        </YakadDocument>
    );
}
```

## Server rendering and client boundaries

YAKAD is designed for React 19 and Next.js App Router. Components that only
describe structure or content can be rendered by Server Components. Interactive
components declare their own client boundary; they can be rendered from a Server
Component without converting the whole page into a Client Component.

Import the stylesheet once from the application root. Do not import CSS Modules
or internal files from the package.

For interactive application-wide services such as `SnackbarProvider`, create a
small application-owned Client Component and place it in the root layout.
Keep data loading and page composition in Server Components where possible.

## Package quality and release

Run the complete package quality gate before publishing:

```bash
npm run check
npm run pack:check
```

`check` runs TypeScript, ESLint, the full test suite, and the production build.
`pack:check` previews the exact npm package file list without publishing.

## Documentation

- [Zero-HTML Architecture](./docs/zero-html-architecture.md)
- [Typography](./docs/typography.md)
- [Layout System](./docs/layout-system.md)
- [Component API Contract](./docs/component-api.md)
- [Design Foundations](./docs/design-foundations.md)
- [Component Refactoring](./docs/component-refactoring.md)
- [Overlay System](./docs/overlay-system.md)
- [Form System](./docs/form-system.md)
- [Actions and Navigation](./docs/actions-navigation.md)
- [Feedback and Data Display](./docs/feedback-data-display.md)
- [Release and SSR Checklist](./docs/release-and-ssr.md)
