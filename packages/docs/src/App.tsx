import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import {
    Box,
    Container,
    Divider,
    Link,
    List,
    ListItem,
    Nav,
    PageShell,
    Row,
    Stack,
    SvgIcon,
    ThemeScript,
    Typography,
    YakadThemeHead,
} from "@yakad/ui";
import {
    AppBar,
    Button,
    IconButton,
    NavigationDrawer,
    SnackbarProvider,
    ThemeProvider,
    TooltipProvider,
} from "@yakad/ui/client";
import { useAppearance } from "./appearance";
import { Markdown } from "./docs/Markdown";
import { docGroups, docHref, docOrder, getDoc, sectionDocs, sectionTitles, type DocEntry } from "./docs/registry";
import { YakadShowcase } from "./YakadShowcase";

/**
 * Routes use the URL hash so the app works from any static host without server rewrites:
 *
 *   #/            the showcase (the introduction)
 *   #/<slug>      docs/<slug>.md, for example #/typography
 *   #<section>    an anchor inside the showcase, for example #forms
 */
type Route = { kind: "showcase"; anchor?: string } | { kind: "doc"; slug: string };

function parseHash(hash: string): Route {
    if (hash.startsWith("#/")) {
        const slug = decodeURIComponent(hash.slice(2).split("?")[0]!.replace(/\/+$/, ""));
        return slug ? { kind: "doc", slug } : { kind: "showcase" };
    }
    return hash.length > 1 ? { kind: "showcase", anchor: decodeURIComponent(hash.slice(1)) } : { kind: "showcase" };
}

function subscribeToHash(listener: () => void) {
    window.addEventListener("hashchange", listener);
    return () => window.removeEventListener("hashchange", listener);
}

function useHash() {
    return useSyncExternalStore(subscribeToHash, () => window.location.hash, () => "");
}

/** The expanded window class starts at 840px (see layout-system.md). */
const expandedQuery = "(min-width: 840px)";

function subscribeToWidth(listener: () => void) {
    const query = window.matchMedia(expandedQuery);
    query.addEventListener("change", listener);
    return () => query.removeEventListener("change", listener);
}

function useExpandedWindow() {
    return useSyncExternalStore(subscribeToWidth, () => window.matchMedia(expandedQuery).matches, () => false);
}

function MenuIcon() {
    return (
        <SvgIcon size={1.5}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </SvgIcon>
    );
}

function SideMenu({ current }: { current: string }) {
    return (
        <Nav aria-label="Site navigation">
            <Stack gap="medium">
                <List density="compact" label="Showcase">
                    <ListItem href="#/" headline="Showcase" selected={current === ""} aria-current={current === "" ? "page" : undefined} />
                </List>
                {docGroups.map((group) => (
                    <Stack key={group.id} gap="extra-small">
                        <Typography variant="label-large" color="muted">
                            {group.title}
                        </Typography>
                        <List density="compact" label={group.title}>
                            {group.docs.map((doc) => (
                                <ListItem
                                    key={doc.slug}
                                    href={docHref(doc.slug)}
                                    headline={doc.label}
                                    selected={doc.slug === current}
                                    aria-current={doc.slug === current ? "page" : undefined}
                                />
                            ))}
                        </List>
                    </Stack>
                ))}
            </Stack>
        </Nav>
    );
}

function sectionsFor(slug: string) {
    return Object.entries(sectionDocs)
        .filter(([, slugs]) => slugs.includes(slug))
        .map(([id]) => ({ id, title: sectionTitles[id] ?? id }));
}

function PreviousNext({ doc }: { doc: DocEntry }) {
    const index = docOrder.findIndex((entry) => entry.slug === doc.slug);
    const previous = index > 0 ? docOrder[index - 1] : undefined;
    const next = index >= 0 ? docOrder[index + 1] : undefined;
    return (
        <Nav aria-label="Previous and next guide">
            <Row gap="medium" justify="between" wrap>
                {previous ? (
                    <Button variant="outlined" asChild>
                        <a href={docHref(previous.slug)}>Previous: {previous.label}</a>
                    </Button>
                ) : (
                    <Box />
                )}
                {next ? (
                    <Button variant="outlined" asChild>
                        <a href={docHref(next.slug)}>Next: {next.label}</a>
                    </Button>
                ) : null}
            </Row>
        </Nav>
    );
}

function DocContent({ slug }: { slug: string }) {
    const doc = getDoc(slug);
    const sections = sectionsFor(slug);
    return (
        <Container maxWidth="52rem" paddingInline="medium" paddingBlock="large">
            {doc ? (
                <Stack gap="large">
                    <Markdown blocks={doc.blocks} />
                    {sections.length > 0 ? (
                        <Stack gap="small">
                            <Divider />
                            <Typography variant="title-medium" as="h2">
                                See it in the showcase
                            </Typography>
                            <Row gap="medium" wrap>
                                {sections.map((section) => (
                                    <Link key={section.id} href={`#${section.id}`}>
                                        {section.title}
                                    </Link>
                                ))}
                            </Row>
                        </Stack>
                    ) : null}
                    <Divider />
                    <PreviousNext doc={doc} />
                </Stack>
            ) : (
                <Stack gap="medium">
                    <Typography variant="headline-medium" as="h1">
                        Guide not found
                    </Typography>
                    <Typography variant="body-large">{`There is no file docs/${slug}.md.`}</Typography>
                    <Link href="#/">Return to the showcase</Link>
                </Stack>
            )}
        </Container>
    );
}

/** Side menu shared by the showcase and the documentation pages. */
function Layout({ current, children }: { current: string; children: ReactNode }) {
    const expanded = useExpandedWindow();
    const [drawerOpen, setDrawerOpen] = useState(false);

    useEffect(() => {
        setDrawerOpen(false);
    }, [current]);

    return (
        <PageShell
            navigationPlacement="start"
            header={
                <AppBar
                    variant="small"
                    headline="Yakad UI"
                    leading={
                        expanded ? undefined : (
                            <IconButton aria-label="Open menu" variant="text" onClick={() => setDrawerOpen(true)}>
                                <MenuIcon />
                            </IconButton>
                        )
                    }
                />
            }
            navigation={
                expanded ? (
                    <Box width="18rem" padding="medium" position="sticky" overflow="auto" maxHeight="100dvh" style={{ insetBlockStart: 0 }}>
                        <SideMenu current={current} />
                    </Box>
                ) : undefined
            }
            mainProps={{ id: "main-content" }}
        >
            {children}
            {expanded ? null : (
                <NavigationDrawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Menu" side="start" size="medium">
                    <SideMenu current={current} />
                </NavigationDrawer>
            )}
        </PageShell>
    );
}

export function App() {
    const hash = useHash();
    const route = parseHash(hash);
    const { scheme, platform, contrast, safeSeed, direction } = useAppearance();

    useEffect(() => {
        document.documentElement.dir = direction;
        document.documentElement.lang = direction === "rtl" ? "fa" : "en";
    }, [direction]);

    const title =
        route.kind === "doc" ? (getDoc(route.slug)?.label ?? "Guide not found") : undefined;

    useEffect(() => {
        document.title = title ? `${title} · Yakad UI` : "Yakad UI showcase";
    }, [title]);

    const anchor = route.kind === "showcase" ? route.anchor : undefined;
    const slug = route.kind === "doc" ? route.slug : undefined;

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (anchor) document.getElementById(anchor)?.scrollIntoView();
            else window.scrollTo(0, 0);
        });
        return () => cancelAnimationFrame(frame);
    }, [anchor, slug]);

    return (
        <ThemeProvider defaultTheme="system" colorScheme={scheme} contrastLevel={contrast} platform={platform} seedColor={safeSeed}>
            <TooltipProvider delayDuration={200}>
                <SnackbarProvider maxVisible={1} defaultDuration={5000}>
                    <YakadThemeHead />
                    <ThemeScript />
                    <Layout current={route.kind === "doc" ? route.slug : ""}>
                        {route.kind === "doc" ? <DocContent slug={route.slug} /> : <YakadShowcase />}
                    </Layout>
                </SnackbarProvider>
            </TooltipProvider>
        </ThemeProvider>
    );
}
