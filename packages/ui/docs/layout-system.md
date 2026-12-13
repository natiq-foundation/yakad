# YAKAD Layout System

YAKAD layout components are the public composition API. Application code should use these components instead of writing raw `div`, `main`, `section`, `nav`, or other layout elements. Native elements remain an implementation detail inside YAKAD.

The layout components use the five Material adaptive window-width classes:

| Class | Minimum width | Default grid columns |
| --- | ---: | ---: |
| compact | 0px | 4 |
| medium | 600px | 8 |
| expanded | 840px | 12 |
| large | 1200px | 12 |
| extraLarge | 1600px | 12 |

These classes describe the available application window, not a physical device category.

## Core layout components

| Component | Purpose |
| --- | --- |
| `Box` | Neutral block, sizing, spacing, position, and overflow primitive |
| `AspectRatio` | Responsive media/content frame with a named or numeric ratio |
| `Container` | Centered content container with responsive maximum width and page gutters |
| `Flex` | General row/column flex layout |
| `Row` | Horizontal flex composition |
| `Column` | Vertical flex composition |
| `Stack` | Backwards-compatible alias for `Column` |
| `Inline` | Wrapping inline row, centered on the cross axis by default |
| `Grid` | Adaptive grid with explicit columns or content-driven auto-fit |
| `GridItem` | Grid child with responsive column span |
| `Center` | Horizontal, vertical, or two-axis centering |
| `Spacer` | Flexible or fixed horizontal/vertical space inside a layout |

## Semantic layout components

| Component | Internal semantic element | Purpose |
| --- | --- | --- |
| `Main` | `main` | Primary page content |
| `Section` | `section` | Thematic content region with token-backed vertical rhythm |
| `Article` | `article` | Self-contained content |
| `Header` | `header` | Introductory or page/section header |
| `Aside` | `aside` | Complementary content |
| `Nav` | `nav` | Navigation landmark |
| `Footer` | `footer` | Page or section footer |

## Application layout components

`AppBar`, `NavigationBar`, `NavigationRail`, `NavigationDrawer`, and `PageShell` provide higher-level application structure. `PageShell` composes header, navigation, main content, and footer regions.

## Responsive values

Responsive props accept a scalar value or a partial map keyed by `compact`, `medium`, `expanded`, `large`, and `extraLarge`.

```tsx
<Container
    maxWidth={{ compact: "100%", expanded: "72rem", extraLarge: "88rem" }}
    paddingInline={{ compact: "small", medium: "large" }}
>
    {children}
</Container>

<Row gap={{ compact: "small", expanded: "large" }} wrap>
    {children}
</Row>

<Grid columns={{ compact: 2, medium: 6, expanded: 12 }} gap="large">
    <GridItem span={{ compact: 2, medium: 3, expanded: 6 }}>
        {children}
    </GridItem>
</Grid>
```

Spacing aliases resolve through YAKAD spacing tokens. CSS lengths such as `1.5rem`, `24px`, `calc(...)`, and numeric pixel values are also accepted where the prop allows CSS lengths.

## Example page composition

```tsx
import {
    Container,
    PageShell,
    Row,
    Section,
    Stack,
    Typography,
} from "@yakad/ui";
import { AppBar, Button, Card } from "@yakad/ui/client";

export function Dashboard() {
    return (
        <PageShell
            header={
                <AppBar headline={<Typography variant="h1">Dashboard</Typography>} />
            }
        >
            <Container maxWidth="72rem">
                <Section gap="large">
                    <Stack gap="small">
                        <Typography variant="h2">Welcome</Typography>
                        <Typography variant="body-large">
                            Dashboard overview
                        </Typography>
                    </Stack>
                    <Row gap="medium">
                        <Button>Get started</Button>
                    </Row>
                    <Card>
                        <Typography variant="h3">Statistics</Typography>
                    </Card>
                </Section>
            </Container>
        </PageShell>
    );
}
```

No consumer-authored class or inline style is needed for this composition. `className` and `style` remain optional escape hatches, not baseline requirements.

## Server rendering

Core layout primitives, static `Footer`, and `PageShell` are Server Component compatible and export from `@yakad/ui`. `AppBar`, hide-on-scroll `Footer`, `NavigationSuite`, and the navigation shells export from `@yakad/ui/client`. See [Zero-HTML Architecture](./zero-html-architecture.md) for the boundary contract and the App Router layout pattern.
