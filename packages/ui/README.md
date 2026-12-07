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

## Documentation

- [Zero-HTML Architecture](./docs/zero-html-architecture.md)
- [Typography](./docs/typography.md)
- [Layout System](./docs/layout-system.md)
- [Component API Contract](./docs/component-api.md)
- [Design Foundations](./docs/design-foundations.md)
