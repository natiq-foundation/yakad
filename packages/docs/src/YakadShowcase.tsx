"use client";

import { useState, type ReactNode } from "react";
import {
    Article,
    AspectRatio,
    Aside,
    Badge,
    Box,
    Center,
    CircularProgress,
    colorPlatforms,
    colorSchemeNames,
    Container,
    Column,
    Divider,
    Flex,
    FocusRing,
    Footer as StaticFooter,
    Form,
    Grid,
    GridItem,
    Header,
    Image,
    Inline,
    Input,
    layoutTokens,
    LinearProgress,
    Link,
    List,
    ListItem,
    LoadingIndicator,
    Main,
    Nav,
    PageShell,
    ProgressIndicator,
    Row,
    Section,
    Spacer,
    Stack,
    Surface,
    SvgIcon,
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableFooter,
    TableHead,
    TableHeader,
    TableRow,
    TextArea,
    Typography,
    VisuallyHidden,
    WavyProgress,
    YakadDocument,
    type Theme,
    type TypographyColor,
    type TypographyVariant,
} from "@yakad/ui";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
    AppBar,
    Autocomplete,
    Avatar,
    AvatarFallback,
    AvatarImage,
    BottomSheet,
    BottomSheetClose,
    BottomSheetContent,
    BottomSheetDescription,
    BottomSheetFooter,
    BottomSheetHandle,
    BottomSheetHeader,
    BottomSheetTitle,
    BottomSheetTrigger,
    Button,
    ButtonGroup,
    ButtonGroupSeparator,
    ButtonGroupText,
    Card,
    CardIcon,
    CardActions,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
    Carousel,
    CarouselContent,
    CarouselIndicators,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
    Checkbox,
    Chip,
    ChipGroup,
    DataTable,
    DatePicker,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
    DockedToolbar,
    ExtendedFloatingActionButton,
    FabMenu,
    FabMenuContent,
    FabMenuItem,
    FabMenuSeparator,
    FabMenuTrigger,
    FlexibleAppBar,
    FloatingActionButton,
    FloatingToolbar,
    Footer,
    FormControl,
    FormDescription,
    FormField,
    FormLabel,
    FormMessage,
    IconButton,
    Label,
    Menu,
    MenuCheckboxItem,
    MenuGroup,
    MenuContent,
    MenuItem,
    MenuLabel,
    MenuRadioGroup,
    MenuRadioItem,
    MenuSeparator,
    MenuShortcut,
    MenuSub,
    MenuSubContent,
    MenuSubTrigger,
    MenuTrigger,
    NavigationBar,
    NavigationBarItem,
    NavigationBarList,
    NavigationDrawer,
    NavigationRail,
    NavigationSuite,
    Popover,
    PopoverAnchor,
    PopoverArrow,
    PopoverClose,
    PopoverContent,
    PopoverTrigger,
    RadioGroup,
    RadioGroupItem,
    SearchBar,
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectLabel,
    SelectSeparator,
    SelectTrigger,
    SelectValue,
    ShortNavigationBar,
    Slider,
    Snackbar,
    SplitButton,
    Switch,
    TextField,
    ThemeProvider,
    TimePicker,
    ToggleButton,
    ToggleButtonGroup,
    Toolbar,
    ToolbarButton,
    ToolbarGroup,
    Tooltip,
    TooltipArrow,
    TooltipContent,
    TooltipTrigger,
    useSnackbar,
    useTheme,
} from "@yakad/ui/client";
import "@yakad/ui/styles.css";
import "./usage.css";
import { useAppearance } from "./appearance";

const previewSrc =
    "data:image/svg+xml," +
    encodeURIComponent(
        `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360" viewBox="0 0 640 360"><rect width="640" height="360" fill="#6750A4"/><circle cx="140" cy="160" r="48" fill="#EADDFF"/><text x="220" y="172" fill="#FFFFFF" font-family="sans-serif" font-size="42">Yakad</text></svg>`,
    );

const buttonVariants = ["filled", "filledTonal", "tonal", "elevated", "outlined", "text"] as const;
const controlSizes = ["extraSmall", "small", "medium", "large", "extraLarge"] as const;
const typeRoles: Array<Exclude<TypographyVariant, `display-${string}` | `headline-${string}`>> = [
    "title-large",
    "title-medium",
    "title-small",
    "body-large",
    "body-medium",
    "body-small",
    "label-large",
    "label-medium",
    "label-small",
    "h1",
    "h2",
    "h3",
    "h4",
    "h5",
    "h6",
];
const displayRoles = ["display-large", "display-medium", "display-small", "headline-large", "headline-medium", "headline-small"] as const;
const typeColors: TypographyColor[] = ["default", "primary", "secondary", "tertiary", "error", "muted", "inverse"];

function PlusIcon() {
    return (
        <SvgIcon size={1.25}>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        </SvgIcon>
    );
}

function GallerySection({ id, title, children }: { id: string; title: string; children: ReactNode }) {
    return (
        <Section id={id} gap="medium" paddingBlock="large">
            <Typography variant="headline-small" as="h2">{title}</Typography>
            <Divider />
            {children}
        </Section>
    );
}

function Usage({ code }: { code: string }) {
    return <pre className="yakad-usage"><code>{code}</code></pre>;
}

function Example({ title, code, children }: { title: string; code: string; children: ReactNode }) {
    return (
        <Surface tone="surface-container-low" elevation={0}>
            <Box padding="medium">
                <Stack gap="small">
                    <Typography variant="title-small" as="h3">{title}</Typography>
                    {children}
                    <Usage code={code} />
                </Stack>
            </Box>
        </Surface>
    );
}

function ThemeControls() {
    const { theme, resolvedTheme, ready, setTheme } = useTheme();
    return (
        <Stack gap="small">
            <Typography variant="body-medium">
                {`Preference ${theme}. Resolved ${resolvedTheme}. Ready ${ready ? "yes" : "reading system preference"}.`}
            </Typography>
            <Inline gap="small">
                {(["light", "dark", "system"] as Theme[]).map((mode) => (
                    <Button key={mode} variant={theme === mode ? "filled" : "outlined"} onClick={() => setTheme(mode)}>
                        {mode}
                    </Button>
                ))}
            </Inline>
        </Stack>
    );
}

function SnackbarExamples() {
    const { enqueueSnackbar, dismissSnackbar, clearSnackbars } = useSnackbar();
    const [lastId, setLastId] = useState<string | null>(null);
    return (
        <Stack gap="small">
            <Inline gap="small">
                {(["standard", "success", "warning", "error"] as const).map((variant) => (
                    <Button
                        key={variant}
                        variant="outlined"
                        onClick={() => setLastId(enqueueSnackbar({
                            message: `${variant} snackbar`,
                            variant,
                            duration: 4000,
                            action: { label: "Undo", onAction: () => undefined },
                        }))}
                    >
                        {variant}
                    </Button>
                ))}
                <Button variant="text" onClick={() => lastId && dismissSnackbar(lastId)}>Dismiss last</Button>
                <Button variant="text" onClick={clearSnackbars}>Clear</Button>
            </Inline>
            <Snackbar message="Standalone snackbar" variant="standard" action={{ label: "Action", onAction: () => undefined }} onDismiss={() => undefined} />
        </Stack>
    );
}

function MenuExamples() {
    const [pinned, setPinned] = useState(true);
    const [density, setDensity] = useState("comfortable");
    return (
        <Menu>
            <MenuTrigger asChild>
                <Button variant="outlined">Open menu</Button>
            </MenuTrigger>
            <MenuContent>
                <MenuGroup>
                    <MenuLabel>Workspace</MenuLabel>
                    <MenuItem>Rename</MenuItem>
                    <MenuItem disabled>Archive</MenuItem>
                </MenuGroup>
                <MenuCheckboxItem checked={pinned} onCheckedChange={(checked) => setPinned(checked === true)}>
                    Pinned
                </MenuCheckboxItem>
                <MenuSeparator />
                <MenuRadioGroup value={density} onValueChange={setDensity}>
                    <MenuRadioItem value="compact">Compact</MenuRadioItem>
                    <MenuRadioItem value="comfortable">Comfortable</MenuRadioItem>
                </MenuRadioGroup>
                <MenuSub>
                    <MenuSubTrigger>Share</MenuSubTrigger>
                    <MenuSubContent>
                        <MenuItem>
                            Copy link
                            <MenuShortcut>⌘C</MenuShortcut>
                        </MenuItem>
                    </MenuSubContent>
                </MenuSub>
            </MenuContent>
        </Menu>
    );
}

function DataTableExample() {
    const rows = [
        { id: "neda", name: "Neda", role: "Design" },
        { id: "arman", name: "Arman", role: "Engineering" },
        { id: "sara", name: "Sara", role: "Research" },
        { id: "reza", name: "Reza", role: "Support" },
    ];
    const [selection, setSelection] = useState<Record<string, boolean>>({});
    const [sorting, setSorting] = useState<{ id: string; direction: "asc" | "desc" } | null>(null);
    const [filter, setFilter] = useState("");
    const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 2 });
    return (
        <DataTable
            label="People"
            caption="Team directory"
            data={rows}
            getRowId={(row) => row.id}
            size="medium"
            stickyHeader
            selectable
            filterable
            rowSelection={selection}
            onRowSelectionChange={setSelection}
            sorting={sorting}
            onSortingChange={setSorting}
            globalFilter={filter}
            onGlobalFilterChange={setFilter}
            filterPlaceholder="Filter people"
            pagination={pagination}
            onPaginationChange={setPagination}
            pageSizeOptions={[2, 4]}
            columns={[
                { id: "name", header: "Name", accessor: (row) => row.name, sortValue: (row) => row.name, sortable: true },
                { id: "role", header: "Role", accessor: (row) => row.role, align: "end", sortable: true, sortValue: (row) => row.role },
            ]}
        />
    );
}

function DocumentShell() {
    return (
        <YakadDocument lang="en" dir="ltr" title="Yakad document" description="Document shell for hosts that do not own html." fontPreloadHref={false}>
            <ThemeProvider defaultTheme="light">
                <Container paddingInline="large" paddingBlock="large">
                    <Stack gap="medium">
                        <Typography variant="headline-medium" as="h1">Document shell</Typography>
                        <Typography variant="body-large">
                            YakadDocument owns html, head, and body. App Router layouts should use YakadThemeHead instead.
                        </Typography>
                        <Link href="./">Return to the gallery</Link>
                    </Stack>
                </Container>
            </ThemeProvider>
        </YakadDocument>
    );
}

function YakadShowcase() {
    const { scheme, setScheme, platform, setPlatform, contrast, setContrast, seed, setSeed, direction, setDirection } = useAppearance();
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [checked, setChecked] = useState(true);
    const [query, setQuery] = useState("Yakad");

    return (
        <Container maxWidth="72rem" paddingInline="medium" paddingBlock="large">
                        <Stack gap="large">
                            <Header gap="small">
                                <Typography variant="display-small" as="h1">Yakad UI</Typography>
                                <Typography variant="body-large">
                                    Interactive gallery of the current server and client APIs. Hover, focus, and press the controls to see their state layers.
                                </Typography>
                                <Inline gap="small">
                                    <Button variant={direction === "ltr" ? "filled" : "outlined"} onClick={() => setDirection("ltr")}>LTR</Button>
                                    <Button variant={direction === "rtl" ? "filled" : "outlined"} onClick={() => setDirection("rtl")}>RTL</Button>
                                    <Link href="?shell=1">Open YakadDocument</Link>
                                </Inline>
                            </Header>

                            <GallerySection id="theme" title="Theme, color, and tokens">
                                <ThemeControls />
                                <Typography variant="label-large">Color scheme</Typography>
                                <Inline gap="small">
                                    {colorSchemeNames.map((name) => (
                                        <Button key={name} size="small" variant={scheme === name ? "filled" : "outlined"} onClick={() => setScheme(name)}>
                                            {name}
                                        </Button>
                                    ))}
                                </Inline>
                                <Typography variant="label-large">Platform</Typography>
                                <Inline gap="small">
                                    {colorPlatforms.map((name) => (
                                        <Button key={name} size="small" variant={platform === name ? "filled" : "text"} onClick={() => setPlatform(name)}>
                                            {name}
                                        </Button>
                                    ))}
                                </Inline>
                                <Stack gap="extra-small">
                                    <Label htmlFor="contrast">Contrast {contrast.toFixed(2)}</Label>
                                    <Slider
                                        label="Contrast"
                                        min={-1}
                                        max={1}
                                        step={0.1}
                                        value={[contrast]}
                                        onValueChange={(value) => setContrast(value[0] ?? 0)}
                                        showValue
                                    />
                                    <Label htmlFor="seed">Seed</Label>
                                    <Input id="seed" aria-label="Seed color" value={seed} onChange={(event) => setSeed(event.target.value)} />
                                </Stack>
                                <Typography variant="body-medium">
                                    {`Window breakpoints: medium ${layoutTokens.breakpoint.compact}, expanded ${layoutTokens.breakpoint.medium}, large ${layoutTokens.breakpoint.expanded}, extra-large ${layoutTokens.breakpoint.large}.`}
                                </Typography>
                                <Inline gap="small">
                                    {(["surface", "surface-container-low", "surface-container", "surface-container-high", "surface-container-highest", "surface-container-lowest"] as const).map((tone) => (
                                        <Surface key={tone} tone={tone} elevation={1}>
                                            <Box padding="small"><Typography variant="label-small">{tone}</Typography></Box>
                                        </Surface>
                                    ))}
                                </Inline>
                            <Usage code={`<ThemeProvider defaultTheme="system" colorScheme="expressive" contrastLevel={0} platform="phone" seedColor="#6750A4">
  <Button onClick={() => setTheme("dark")}>Dark</Button>
</ThemeProvider>`} />
</GallerySection>

                            <GallerySection id="typography" title="Typography">
                                <Stack gap="extra-small">
                                    {displayRoles.map((variant) => (
                                        <Typography key={variant} variant={variant} as="p">{variant}</Typography>
                                    ))}
                                    {typeRoles.map((variant) => (
                                        <Typography key={variant} variant={variant}>{variant}</Typography>
                                    ))}
                                </Stack>
                                <Inline gap="medium">
                                    {typeColors.map((color) => (
                                        <Typography key={color} variant="label-large" color={color}>{color}</Typography>
                                    ))}
                                </Inline>
                                <Typography variant="body-large" emphasized align="center">Emphasized, centered body</Typography>
                                <Typography variant="body-medium" truncate>This line truncates when the container is narrower than the sentence.</Typography>
                                <Typography variant="body-medium" maxLines={2}>
                                    Two-line clamp. Yakad keeps the rest of the sentence available only up to the requested number of lines, then clips it.
                                </Typography>
                                <Typography variant="title-medium" as="p" fontAxes={{ width: 110, grade: 25, opticalSize: 24 }}>
                                    Optional width, grade, and optical size
                                </Typography>
                            <Usage code={`<Typography variant="display-small" as="h1">Display</Typography>
<Typography variant="headline-small" as="h2">Headline</Typography>
<Typography variant="title-large">Title</Typography>
<Typography variant="body-large" emphasized color="primary">Body</Typography>
<Typography variant="label-medium" color="muted">Label</Typography>
<Typography variant="h1">Heading</Typography>
<Typography variant="body-medium" truncate>Truncated line</Typography>
<Typography variant="body-medium" maxLines={2}>Clamped copy</Typography>
<Typography variant="title-medium" as="p" fontAxes={{ width: 110, grade: 25, opticalSize: 24 }}>Axes</Typography>`} />
</GallerySection>

                            <GallerySection id="layout" title="Layout">
                                <Example title="Box spacing and responsive width" code={`<Box padding="medium" paddingInline={{ compact: "small", expanded: "extra-large" }} display="flex">
  <Typography variant="body-medium">Padding grows with the window.</Typography>
</Box>`}>
                                    <Box padding="medium" paddingInline={{ compact: "small", expanded: "extra-large" }} display="flex">
                                        <Typography variant="body-medium">Padding grows from the compact window to the expanded window.</Typography>
                                    </Box>
                                </Example>
                                <Example title="Flex, row, column, stack, inline, spacer, and center" code={`<Row gap="small" justify="between" align="center">
  <Typography variant="label-large">Start</Typography>
  <Spacer />
  <Typography variant="label-large">End</Typography>
</Row>
<Inline gap="small">
  <Button size="small">One</Button>
  <Button size="small" variant="outlined">Two</Button>
</Inline>
<Center axis="both" minHeight="6rem">
  <Typography variant="body-medium">Centered</Typography>
</Center>
<Flex direction="row" gap="small" wrap>
  <Column gap="extra-small"><Typography variant="label-medium">Column</Typography></Column>
  <Stack gap="extra-small"><Typography variant="label-medium">Stack</Typography></Stack>
</Flex>`}>
                                    <Row gap="small" justify="between" align="center">
                                        <Typography variant="label-large">Start</Typography>
                                        <Spacer />
                                        <Typography variant="label-large">End</Typography>
                                    </Row>
                                    <Inline gap="small">
                                        <Button size="small">One</Button>
                                        <Button size="small" variant="outlined">Two</Button>
                                    </Inline>
                                    <Center axis="both" minHeight="6rem">
                                        <Typography variant="body-medium">Centered</Typography>
                                    </Center>
                                    <Flex direction="row" gap="small" wrap>
                                        <Column gap="extra-small"><Typography variant="label-medium">Column</Typography></Column>
                                        <Stack gap="extra-small"><Typography variant="label-medium">Stack</Typography></Stack>
                                    </Flex>
                                </Example>
                                <Example title="Grid, container, main, and aspect ratio" code={`<Grid columns={{ compact: 1, medium: 2, expanded: 4 }} gap="small">
  <GridItem span={{ compact: 1, expanded: 2 }}>Wide cell</GridItem>
  <GridItem>Cell</GridItem>
</Grid>
<Main gap="small">
  <Typography variant="body-medium">Main content</Typography>
</Main>
<AspectRatio ratio="wide" fit="cover">
  <Image src={src} alt="Wide preview" />
</AspectRatio>
<AspectRatio ratio={{ compact: "square", expanded: "cinema" }} fit="contain">
  <Image src={src} alt="Adaptive ratio" />
</AspectRatio>`}>
                                    <Grid columns={{ compact: 1, medium: 2, expanded: 4 }} gap="small">
                                        <GridItem span={{ compact: 1, expanded: 2 }}><Surface tone="surface-container" elevation={1}><Box padding="small"><Typography variant="body-medium">Span 2 when expanded</Typography></Box></Surface></GridItem>
                                        <GridItem><Surface tone="surface-container-high"><Box padding="small"><Typography variant="body-medium">Cell</Typography></Box></Surface></GridItem>
                                        <GridItem><Surface tone="surface-container-highest"><Box padding="small"><Typography variant="body-medium">Cell</Typography></Box></Surface></GridItem>
                                    </Grid>
                                    <Main gap="small">
                                        <Typography variant="body-medium">Main is a semantic main element with flex alignment.</Typography>
                                    </Main>
                                    <AspectRatio ratio="wide" fit="cover">
                                        <Image src={previewSrc} alt="Wide preview" />
                                    </AspectRatio>
                                    <AspectRatio ratio={{ compact: "square", expanded: "cinema" }} fit="contain">
                                        <Image src={previewSrc} alt="Adaptive ratio" />
                                    </AspectRatio>
                                </Example>
                                <Example title="Semantic regions and dividers" code={`<Article gap="small">
  <Typography variant="title-medium" as="h3">Article</Typography>
  <Aside><Typography variant="body-small">Aside</Typography></Aside>
  <Nav aria-label="Section"><Link href="#theme">Theme</Link></Nav>
</Article>
<Divider variant="solid" />
<Divider variant="dotted" />
<Divider variant="dashed" />
<Divider variant="shortLine" />
<Divider orientation="vertical" />`}>
                                    <Article gap="small" paddingBlock="small">
                                        <Typography variant="title-medium" as="h3">Article</Typography>
                                        <Aside><Typography variant="body-small">Aside</Typography></Aside>
                                        <Nav aria-label="Section"><Link href="#theme">Theme</Link></Nav>
                                    </Article>
                                    <Stack gap="small">
                                        {(["solid", "dotted", "dashed", "shortLine"] as const).map((variant) => (
                                            <Divider key={variant} variant={variant} />
                                        ))}
                                        <Row gap="small" align="center">
                                            <Typography variant="label-medium">Left</Typography>
                                            <Divider orientation="vertical" />
                                            <Typography variant="label-medium">Right</Typography>
                                        </Row>
                                    </Stack>
                                </Example>
                            </GallerySection>

                            <GallerySection id="primitives" title="Primitives">
                                <FocusRing>
                                    <Button variant="text">Focus ring wrapper</Button>
                                </FocusRing>
                                <Typography variant="body-medium">
                                    Hidden label follows
                                    <VisuallyHidden> for assistive technology</VisuallyHidden>
                                </Typography>
                                <SvgIcon size={2} aria-label="Add">
                                    <svg viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" /></svg>
                                </SvgIcon>
                                <Image src={previewSrc} alt="Yakad preview" shape="rounded" fit="cover" width={320} height={180} />
                                <Inline gap="small">
                                    <Image src={previewSrc} alt="Circular crop" shape="circular" fit="cover" width={72} height={72} />
                                    <Image src={previewSrc} alt="Contained square" shape="square" fit="contain" width={96} height={72} />
                                </Inline>
                            <Usage code={`<FocusRing><Button variant="text">Focus ring wrapper</Button></FocusRing>
<VisuallyHidden>for assistive technology</VisuallyHidden>
<SvgIcon size={1.25} aria-label="Add"><svg viewBox="0 0 24 24" /></SvgIcon>
<Image src={src} alt="Yakad preview" shape="rounded" fit="cover" width={320} height={180} />
<Image src={src} alt="Circular crop" shape="circular" fit="cover" width={72} height={72} />
<Image src={src} alt="Contained square" shape="square" fit="contain" width={96} height={72} />`} />
</GallerySection>

                            <GallerySection id="actions" title="Actions">
                                <Example title="Button variants, sizes, shapes, and disabled" code={`<Button variant="filled">Filled</Button>
<Button variant="filledTonal">Filled tonal</Button>
<Button variant="tonal">Tonal</Button>
<Button variant="elevated">Elevated</Button>
<Button variant="outlined">Outlined</Button>
<Button variant="text">Text</Button>
<Button size="extraSmall">extraSmall</Button>
<Button size="small">small</Button>
<Button size="medium">medium</Button>
<Button size="large">large</Button>
<Button size="extraLarge">extraLarge</Button>
<Button shape="round">Round</Button>
<Button shape="square" variant="elevated">Square</Button>
<Button disabled>Disabled</Button>
<IconButton aria-label="Add"><PlusIcon /></IconButton>
<Button asChild variant="outlined"><Link href="#forms">Slot link</Link></Button>`}>
                                    <Inline gap="small">
                                        {buttonVariants.map((variant) => (
                                            <Button key={variant} variant={variant}>{variant}</Button>
                                        ))}
                                    </Inline>
                                    <Inline gap="small">
                                        {controlSizes.map((size) => (
                                            <Button key={size} size={size} variant="filledTonal">{size}</Button>
                                        ))}
                                    </Inline>
                                    <Inline gap="small">
                                        <Button shape="round">Round</Button>
                                        <Button shape="square" variant="elevated">Square</Button>
                                        <Button disabled>Disabled</Button>
                                        <IconButton aria-label="Add" variant="filled"><PlusIcon /></IconButton>
                                        <Button asChild variant="outlined"><Link href="#forms">Slot link</Link></Button>
                                    </Inline>
                                </Example>
                                <Example title="Button group" code={`<ButtonGroup orientation="horizontal" aria-label="Alignment">
  <Button variant="outlined">Left</Button>
  <ButtonGroupSeparator />
  <Button variant="outlined">Center</Button>
  <ButtonGroupText>Text</ButtonGroupText>
</ButtonGroup>
<ButtonGroup orientation="vertical" aria-label="Vertical actions">
  <Button variant="text">First</Button>
  <Button variant="text">Second</Button>
</ButtonGroup>`}>
                                    <ButtonGroup orientation="horizontal" aria-label="Alignment">
                                        <Button variant="outlined">Left</Button>
                                        <ButtonGroupSeparator />
                                        <Button variant="outlined">Center</Button>
                                        <ButtonGroupText>Text</ButtonGroupText>
                                    </ButtonGroup>
                                    <ButtonGroup orientation="vertical" aria-label="Vertical actions">
                                        <Button variant="text">First</Button>
                                        <Button variant="text">Second</Button>
                                    </ButtonGroup>
                                </Example>
                                <Example title="Toggle, split, toolbar, and floating actions" code={`<ToggleButtonGroup label="Format" type="single" defaultValue="bold">
  <ToggleButton value="bold">Bold</ToggleButton>
  <ToggleButton value="italic" variant="outlined">Italic</ToggleButton>
  <ToggleButton value="underline" variant="filled">Underline</ToggleButton>
</ToggleButtonGroup>
<ToggleButton pressed={pressed} onPressedChange={setPressed}>Pressed</ToggleButton>
<SplitButton menuLabel="More save actions" onAction={() => undefined} menuItems={<MenuItem>Save a copy</MenuItem>}>
  Save
</SplitButton>
<Toolbar label="Editor" variant="standard">
  <ToolbarGroup>
    <ToolbarButton>Cut</ToolbarButton>
    <ToolbarButton iconOnly aria-label="Copy">Copy</ToolbarButton>
  </ToolbarGroup>
</Toolbar>
<FloatingToolbar label="Selection"><ToolbarButton>Comment</ToolbarButton></FloatingToolbar>
<DockedToolbar label="Dock"><ToolbarButton>Share</ToolbarButton></DockedToolbar>
<FloatingActionButton aria-label="Create" variant="primary" size="medium"><PlusIcon /></FloatingActionButton>
<ExtendedFloatingActionButton icon={<PlusIcon />}>Create</ExtendedFloatingActionButton>
<FabMenu>
  <FabMenuTrigger asChild><Button variant="outlined">FAB menu</Button></FabMenuTrigger>
  <FabMenuContent>
    <FabMenuItem>New file</FabMenuItem>
    <FabMenuSeparator />
    <FabMenuItem>New folder</FabMenuItem>
  </FabMenuContent>
</FabMenu>`}>
                                    <ToggleButtonGroup label="Format" type="single" defaultValue="bold">
                                        <ToggleButton value="bold">Bold</ToggleButton>
                                        <ToggleButton value="italic" variant="outlined">Italic</ToggleButton>
                                        <ToggleButton value="underline" variant="filled">Underline</ToggleButton>
                                    </ToggleButtonGroup>
                                    <ToggleButton pressed={checked} onPressedChange={setChecked}>Pressed {checked ? "on" : "off"}</ToggleButton>
                                    <SplitButton menuLabel="More save actions" onAction={() => undefined} menuItems={<MenuItem>Save a copy</MenuItem>}>
                                        Save
                                    </SplitButton>
                                    <Toolbar label="Editor" variant="standard">
                                        <ToolbarGroup>
                                            <ToolbarButton>Cut</ToolbarButton>
                                            <ToolbarButton iconOnly aria-label="Copy">Copy</ToolbarButton>
                                        </ToolbarGroup>
                                    </Toolbar>
                                    <FloatingToolbar label="Selection"><ToolbarButton>Comment</ToolbarButton></FloatingToolbar>
                                    <DockedToolbar label="Dock"><ToolbarButton>Share</ToolbarButton></DockedToolbar>
                                    <Inline gap="small">
                                        {(["primary", "surface", "secondary", "tertiary"] as const).map((variant) => (
                                            <FloatingActionButton key={variant} aria-label={variant} variant={variant}><PlusIcon /></FloatingActionButton>
                                        ))}
                                        {(["small", "medium", "large"] as const).map((size) => (
                                            <FloatingActionButton key={size} aria-label={size} size={size}><PlusIcon /></FloatingActionButton>
                                        ))}
                                        <ExtendedFloatingActionButton icon={<PlusIcon />}>Create</ExtendedFloatingActionButton>
                                    </Inline>
                                    <FabMenu>
                                        <FabMenuTrigger asChild>
                                            <Button variant="outlined">FAB menu</Button>
                                        </FabMenuTrigger>
                                        <FabMenuContent>
                                            <FabMenuItem>New file</FabMenuItem>
                                            <FabMenuSeparator />
                                            <FabMenuItem>New folder</FabMenuItem>
                                        </FabMenuContent>
                                    </FabMenu>
                                </Example>
                            </GallerySection>

                            <GallerySection id="navigation" title="Navigation">
                                <AppBar variant="small" headline={<Typography variant="title-large" as="span">Small</Typography>} leading={<IconButton aria-label="Menu"><PlusIcon /></IconButton>} actions={<Button variant="text">Save</Button>} />
                                <AppBar variant="centerAligned" headline="Center" />
                                <AppBar variant="medium" headline="Medium" trackScroll scrollThreshold={8} />
                                <AppBar variant="large" headline="Large" />
                                <FlexibleAppBar headline="Flexible" subtitle="Collapses while scrolling" trackScroll sticky />
                                <NavigationBar aria-label="Primary" labelVisibility="always">
                                    <NavigationBarList>
                                        <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Home" active />
                                        <NavigationBarItem href="#forms" icon={<PlusIcon />} label="Forms" />
                                    </NavigationBarList>
                                </NavigationBar>
                                <ShortNavigationBar aria-label="Short" labelVisibility="selected">
                                    <NavigationBarList>
                                        <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Now" active />
                                        <NavigationBarItem href="#forms" icon={<PlusIcon />} label="Later" />
                                    </NavigationBarList>
                                </ShortNavigationBar>
                                <NavigationRail label="Rail" size="standard" labelVisibility="always" header={<Typography variant="label-medium">Rail</Typography>}>
                                    <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Inbox" active />
                                    <NavigationBarItem href="#data" icon={<PlusIcon />} label="Files" />
                                </NavigationRail>
                                <Inline gap="small">
                                    <Button onClick={() => setDrawerOpen(true)}>Open drawer</Button>
                                </Inline>
                                <NavigationDrawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Navigation" description="Modal drawer" side="start" size="medium">
                                    <List label="Drawer destinations">
                                        <ListItem headline="Inbox" interactive onClick={() => setDrawerOpen(false)} />
                                        <ListItem headline="Drafts" interactive onClick={() => setDrawerOpen(false)} />
                                    </List>
                                </NavigationDrawer>
                                <NavigationSuite
                                    bar={<NavigationBar aria-label="Suite bar"><NavigationBarList><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Bar" active /></NavigationBarList></NavigationBar>}
                                    rail={<NavigationRail label="Suite rail" size="compact"><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Rail" active /></NavigationRail>}
                                    drawer={<NavigationRail label="Suite drawer" size="wide"><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Drawer" active /></NavigationRail>}
                                />
                            <Usage code={`<AppBar variant="small" headline="Small" leading={<IconButton aria-label="Menu"><PlusIcon /></IconButton>} actions={<Button variant="text">Save</Button>} />
<AppBar variant="centerAligned" headline="Center" />
<AppBar variant="medium" headline="Medium" trackScroll scrollThreshold={8} />
<AppBar variant="large" headline="Large" />
<FlexibleAppBar headline="Flexible" subtitle="Collapses while scrolling" trackScroll sticky />
<NavigationBar aria-label="Primary" labelVisibility="always">
  <NavigationBarList>
    <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Home" active />
  </NavigationBarList>
</NavigationBar>
<ShortNavigationBar aria-label="Short" labelVisibility="selected">
  <NavigationBarList>
    <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Now" active />
  </NavigationBarList>
</ShortNavigationBar>
<NavigationRail label="Rail" size="standard" labelVisibility="always">
  <NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Inbox" active />
</NavigationRail>
<NavigationDrawer open={open} onOpenChange={setOpen} title="Navigation" side="start" size="medium">
  <List label="Drawer destinations"><ListItem headline="Inbox" interactive onClick={() => setOpen(false)} /></List>
</NavigationDrawer>
<NavigationSuite
  bar={<NavigationBar aria-label="Suite bar"><NavigationBarList><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Bar" active /></NavigationBarList></NavigationBar>}
  rail={<NavigationRail label="Suite rail" size="compact"><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Rail" active /></NavigationRail>}
  drawer={<NavigationRail label="Suite drawer" size="wide"><NavigationBarItem href="#navigation" icon={<PlusIcon />} label="Drawer" active /></NavigationRail>}
/>`} />
</GallerySection>

                            <GallerySection id="cards" title="Cards">
                                <Inline gap="medium">
                                    {(["elevated", "filled", "outlined"] as const).map((variant) => (
                                        <Card key={variant} variant={variant} padding="medium">
                                            <CardHeader>
                                                <CardTitle>{variant}</CardTitle>
                                                <CardDescription>Static card from the server entry is also available. This one is the client card.</CardDescription>
                                            </CardHeader>
                                            <CardContent><Typography variant="body-medium">Content</Typography></CardContent>
                                            <CardActions><Button variant="text">Action</Button></CardActions>
                                        </Card>
                                    ))}
                                </Inline>
                                <Card variant="elevated" interactive onClick={() => undefined}>
                                    <CardHeader>
                                        <CardIcon><PlusIcon /></CardIcon>
                                        <CardTitle>Interactive</CardTitle>
                                        <CardDescription>Keyboard activates this card.</CardDescription>
                                    </CardHeader>
                                </Card>
                                <Card variant="filled" interactive disabled>
                                    <CardContent><Typography variant="body-medium">Disabled interactive card</Typography></CardContent>
                                </Card>
                            <Usage code={`<Card variant="elevated" padding="medium">
  <CardHeader>
    <CardIcon><PlusIcon /></CardIcon>
    <CardTitle>Elevated</CardTitle>
    <CardDescription>Supporting text</CardDescription>
  </CardHeader>
  <CardContent><Typography variant="body-medium">Content</Typography></CardContent>
  <CardActions><Button variant="text">Action</Button></CardActions>
</Card>
<Card variant="filled" />
<Card variant="outlined" />
<Card variant="elevated" interactive onClick={() => undefined}><CardTitle>Interactive</CardTitle></Card>
<Card variant="filled" interactive disabled><CardContent>Disabled</CardContent></Card>`} />
</GallerySection>

                            <GallerySection id="feedback" title="Feedback">
                                <Inline gap="medium" align="center">
                                    <Badge value={8}><Button variant="outlined">Inbox</Button></Badge>
                                    <Badge value={120} max={99} tone="primary"><Avatar><AvatarFallback>A</AvatarFallback></Avatar></Badge>
                                    <Badge dot tone="tertiary" label="New"><Typography variant="label-large">Dot</Typography></Badge>
                                    <Badge value={0} showZero overlap={false}>Zero</Badge>
                                    <Badge value={3} variant="small" tone="secondary" invisible>Hidden</Badge>
                                </Inline>
                                <Stack gap="small">
                                    <LinearProgress label="Upload" value={40} max={100} />
                                    <ProgressIndicator label="Buffer" value={70} buffer={90} />
                                    <LinearProgress label="Indeterminate upload" />
                                    <Inline gap="medium" align="center">
                                        {controlSizes.map((size) => (
                                            <CircularProgress key={size} label={`Progress ${size}`} value={60} size={size} />
                                        ))}
                                        <CircularProgress label="Indeterminate progress" />
                                        <WavyProgress label="Upload wave" value={65} amplitude={4} />
                                        <WavyProgress label="Indeterminate wave" />
                                    </Inline>
                                    <Inline gap="medium">
                                        {controlSizes.map((size) => (
                                            <LoadingIndicator key={size} size={size} label={`Loading ${size}`} />
                                        ))}
                                        <LoadingIndicator variant="contained" label="Contained loading" />
                                    </Inline>
                                </Stack>
                                <SnackbarExamples />
                            <Usage code={`<Badge value={8}><Button variant="outlined">Inbox</Button></Badge>
<Badge value={120} max={99} tone="primary"><Avatar><AvatarFallback>A</AvatarFallback></Avatar></Badge>
<Badge dot tone="tertiary" label="New"><Typography variant="label-large">Dot</Typography></Badge>
<Badge value={0} showZero overlap={false}>Zero</Badge>
<Badge value={3} variant="small" tone="secondary" invisible>Hidden</Badge>
<LinearProgress label="Upload" value={40} max={100} />
<ProgressIndicator label="Buffer" value={70} buffer={90} />
<CircularProgress label="Progress" value={60} size="medium" />
<WavyProgress label="Indeterminate wave" />
<LoadingIndicator size="medium" label="Loading" />
<LoadingIndicator variant="contained" label="Contained loading" />
<Snackbar message="Standalone snackbar" variant="standard" action={{ label: "Action", onAction: () => undefined }} onDismiss={() => undefined} />`} />
</GallerySection>

                            <GallerySection id="data" title="Lists, tables, and carousel">
                                <List label="Messages" density="comfortable" dividers>
                                    <ListItem overline="Today" headline="Review" supporting="Two comments" leading={<PlusIcon />} trailing={<Typography variant="label-small">2</Typography>} selected interactive />
                                    <ListItem headline="Quiet item" />
                                    <ListItem headline="Link item" href="#data" />
                                    <ListItem headline="Disabled" disabled interactive />
                                </List>
                                <List label="Compact ordered" ordered density="compact">
                                    <ListItem headline="First" />
                                    <ListItem headline="Second" />
                                </List>
                                <List label="Spacious" density="spacious">
                                    <ListItem headline="More room" supporting="Density token" />
                                </List>
                                <Table size="medium">
                                    <TableCaption>Low-level table</TableCaption>
                                    <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
                                    <TableBody>
                                        <TableRow><TableCell>Neda</TableCell><TableCell>Active</TableCell></TableRow>
                                    </TableBody>
                                    <TableFooter><TableRow><TableCell>Total</TableCell><TableCell>1</TableCell></TableRow></TableFooter>
                                </Table>
                                <DataTableExample />
                                <Carousel label="Projects" orientation="horizontal">
                                    <CarouselPrevious />
                                    <CarouselContent>
                                        {(["small", "medium", "large", "full"] as const).map((size) => (
                                            <CarouselItem key={size} size={size}>
                                                <Surface tone="surface-container" elevation={1}><Box padding="medium"><Typography variant="title-medium" as="h3">{size}</Typography></Box></Surface>
                                            </CarouselItem>
                                        ))}
                                    </CarouselContent>
                                    <CarouselNext />
                                    <CarouselIndicators />
                                </Carousel>
                            <Usage code={`<List label="Messages" density="comfortable" dividers>
  <ListItem overline="Today" headline="Review" supporting="Two comments" selected interactive />
  <ListItem headline="Link item" href="#data" />
  <ListItem headline="Disabled" disabled interactive />
</List>
<List label="Compact ordered" ordered density="compact"><ListItem headline="First" /></List>
<List label="Spacious" density="spacious"><ListItem headline="More room" supporting="Density token" /></List>
<Table size="medium">
  <TableCaption>Low-level table</TableCaption>
  <TableHeader><TableRow><TableHead>Name</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
  <TableBody><TableRow><TableCell>Neda</TableCell><TableCell>Active</TableCell></TableRow></TableBody>
  <TableFooter><TableRow><TableCell>Total</TableCell><TableCell>1</TableCell></TableRow></TableFooter>
</Table>
<DataTable label="People" data={rows} columns={columns} selectable filterable pagination={{ pageIndex: 0, pageSize: 2 }} pageSizeOptions={[2, 4]} />
<Carousel label="Projects" orientation="horizontal">
  <CarouselPrevious />
  <CarouselContent>
    <CarouselItem size="small">Small</CarouselItem>
    <CarouselItem size="medium">Medium</CarouselItem>
    <CarouselItem size="large">Large</CarouselItem>
    <CarouselItem size="full">Full</CarouselItem>
  </CarouselContent>
  <CarouselNext />
  <CarouselIndicators />
</Carousel>`} />
</GallerySection>

                            <GallerySection id="forms" title="Forms">
                                <Form gap="large" onSubmit={(event) => event.preventDefault()}>
                                    <TextField label="Name" supportingText="As shown to teammates" />
                                    <TextField label="Email" variant="outlined" error supportingText="Enter a valid address" leadingIcon={<PlusIcon />} trailingIcon={<PlusIcon />} prefix="to:" suffix="@yakad" required disabled={false} />
                                    <TextField label="Disabled" disabled defaultValue="Read only" />
                                    <Inline gap="small">
                                        <Label size="small" htmlFor="note">Small label</Label>
                                        <Label size="medium">Medium</Label>
                                        <Label size="large" disabled>Disabled</Label>
                                    </Inline>
                                    <FormField name="city" required error="Choose a city">
                                        <FormLabel>City</FormLabel>
                                        <FormControl>
                                            <Input aria-label="City" placeholder="Tehran" />
                                        </FormControl>
                                        <FormDescription>Used for local time.</FormDescription>
                                        <FormMessage />
                                    </FormField>
                                    <Inline gap="small">
                                        {(["outlined", "filled"] as const).map((variant) => (
                                            controlSizes.map((size) => (
                                                <Input key={`${variant}-${size}`} aria-label={`${variant} ${size}`} variant={variant} size={size} defaultValue={size} />
                                            ))
                                        ))}
                                        <Input aria-label="Deprecated box size" boxSize="normal" placeholder="boxSize normal" />
                                        <Input aria-label="Invalid" aria-invalid />
                                    </Inline>
                                    <TextArea aria-label="Notes" defaultValue="Notes" resize="vertical" />
                                    <TextArea aria-label="Error notes" error resize="none" defaultValue="Cannot be empty" />
                                    <TextArea aria-label="Both resize" resize="both" />
                                    <Inline gap="medium" align="center">
                                        <Checkbox aria-label="Accept" defaultChecked />
                                        <Checkbox aria-label="Error" error />
                                        <Checkbox aria-label="Disabled" disabled />
                                        <Checkbox aria-label="Mixed" checked="indeterminate" />
                                    </Inline>
                                    <RadioGroup aria-label="Plan" defaultValue="pro" orientation="horizontal">
                                        <Label><RadioGroupItem value="free" aria-label="Free" /> Free</Label>
                                        <Label><RadioGroupItem value="pro" aria-label="Pro" /> Pro</Label>
                                        <Label><RadioGroupItem value="team" aria-label="Team" disabled /> Team</Label>
                                    </RadioGroup>
                                    <RadioGroup aria-label="Orientation" orientation="vertical" defaultValue="a">
                                        <RadioGroupItem value="a" aria-label="A" />
                                        <RadioGroupItem value="b" aria-label="B" />
                                    </RadioGroup>
                                    <Switch aria-label="Notifications" defaultChecked />
                                    <Switch aria-label="Disabled switch" disabled />
                                    <Slider label="Volume" defaultValue={[30]} max={100} showValue />
                                    <Slider label="Range" defaultValue={[20, 70]} max={100} error showValue valueFormatter={(value) => `${value}%`} />
                                    <ChipGroup label="Filters">
                                        <Chip variant="assist">Assist</Chip>
                                        <Chip variant="filter" defaultSelected>Filter</Chip>
                                        <Chip variant="input" onRemove={() => undefined}>Input</Chip>
                                        <Chip variant="suggestion" leadingIcon={<PlusIcon />}>Suggestion</Chip>
                                        <Chip disabled>Disabled</Chip>
                                    </ChipGroup>
                                    <Select defaultValue="design">
                                        <SelectTrigger aria-label="Team">
                                            <SelectValue placeholder="Choose a team" />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectGroup>
                                                <SelectLabel>Teams</SelectLabel>
                                                <SelectItem value="design">Design</SelectItem>
                                                <SelectSeparator />
                                                <SelectItem value="engineering">Engineering</SelectItem>
                                                <SelectItem value="disabled" disabled>Disabled</SelectItem>
                                            </SelectGroup>
                                        </SelectContent>
                                    </Select>
                                    <SearchBar label="Search library" defaultValue={query} onValueChange={setQuery} clearable size="medium" variant="docked" />
                                    <SearchBar label="Small search" size="small" placeholder="Small" />
                                    <SearchBar label="Full screen search" variant="fullScreen" placeholder="Full screen" />
                                    <Autocomplete
                                        label="Country"
                                        options={[
                                            { value: "ir", label: "Iran" },
                                            { value: "fr", label: "France" },
                                            { value: "jp", label: "Japan", disabled: true },
                                        ]}
                                        placeholder="Type a country"
                                    />
                                    <Autocomplete label="Loading" options={[]} loading placeholder="Searching" />
                                    <Autocomplete label="Error" options={[{ value: "a", label: "Alpha" }]} error />
                                    <DatePicker label="Start" defaultValue="2026-12-13" supportingText="ISO date" todayLabel="Today" clearLabel="Clear" />
                                    <DatePicker label="Invalid date" error="Choose a future date" />
                                    <TimePicker label="Standup" defaultValue="09:30" format="12h" mode="dial" />
                                    <TimePicker label="Deadline" defaultValue="18:00" format="24h" mode="input" />
                                    <Button type="submit">Submit form</Button>
                                </Form>
                            <Usage code={`<Form gap="large" onSubmit={(event) => event.preventDefault()}>
  <TextField label="Name" supportingText="As shown to teammates" />
  <TextField label="Email" variant="outlined" error supportingText="Enter a valid address" required />
  <TextField label="Disabled" disabled defaultValue="Read only" />
  <Label size="small" htmlFor="note">Small label</Label>
  <FormField name="city" required error="Choose a city">
    <FormLabel>City</FormLabel>
    <FormControl><Input aria-label="City" placeholder="Tehran" /></FormControl>
    <FormDescription>Used for local time.</FormDescription>
    <FormMessage />
  </FormField>
  <Input aria-label="Outlined" variant="outlined" size="medium" />
  <Input aria-label="Filled" variant="filled" size="large" />
  <TextArea aria-label="Notes" resize="vertical" />
  <Checkbox aria-label="Accept" defaultChecked />
  <Checkbox aria-label="Error" error />
  <Checkbox aria-label="Mixed" checked="indeterminate" />
  <RadioGroup aria-label="Plan" defaultValue="pro" orientation="horizontal">
    <RadioGroupItem value="free" aria-label="Free" />
    <RadioGroupItem value="pro" aria-label="Pro" />
  </RadioGroup>
  <Switch aria-label="Notifications" defaultChecked />
  <Slider label="Volume" defaultValue={[30]} max={100} showValue />
  <ChipGroup label="Filters">
    <Chip variant="assist">Assist</Chip>
    <Chip variant="filter" defaultSelected>Filter</Chip>
    <Chip variant="input" onRemove={() => undefined}>Input</Chip>
    <Chip variant="suggestion">Suggestion</Chip>
  </ChipGroup>
  <Select defaultValue="design">
    <SelectTrigger aria-label="Team"><SelectValue placeholder="Choose a team" /></SelectTrigger>
    <SelectContent>
      <SelectGroup>
        <SelectLabel>Teams</SelectLabel>
        <SelectItem value="design">Design</SelectItem>
        <SelectSeparator />
        <SelectItem value="engineering">Engineering</SelectItem>
      </SelectGroup>
    </SelectContent>
  </Select>
  <SearchBar label="Search library" clearable size="medium" variant="docked" />
  <Autocomplete label="Country" options={[{ value: "ir", label: "Iran" }]} />
  <DatePicker label="Start" defaultValue="2026-12-13" />
  <TimePicker label="Standup" defaultValue="09:30" format="12h" mode="dial" />
  <Button type="submit">Submit form</Button>
</Form>`} />
</GallerySection>

                            <GallerySection id="overlays" title="Overlays">
                                <Inline gap="small">
                                    <Dialog>
                                        <DialogTrigger asChild><Button>Dialog</Button></DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>Save changes</DialogTitle>
                                                <DialogDescription>Unsaved notes stay on this device.</DialogDescription>
                                            </DialogHeader>
                                            <DialogFooter>
                                                <DialogClose asChild><Button variant="text">Close</Button></DialogClose>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                    <AlertDialog>
                                        <AlertDialogTrigger asChild><Button variant="outlined">Alert</Button></AlertDialogTrigger>
                                        <AlertDialogContent>
                                            <AlertDialogHeader>
                                                <AlertDialogTitle>Delete file</AlertDialogTitle>
                                                <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
                                            </AlertDialogHeader>
                                            <AlertDialogFooter>
                                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                <AlertDialogAction>Delete</AlertDialogAction>
                                            </AlertDialogFooter>
                                        </AlertDialogContent>
                                    </AlertDialog>
                                    <Popover>
                                        <PopoverAnchor />
                                        <PopoverTrigger asChild><Button variant="text">Popover</Button></PopoverTrigger>
                                        <PopoverContent>
                                            <Typography variant="body-medium">Anchored content</Typography>
                                            <PopoverClose>Close</PopoverClose>
                                            <PopoverArrow />
                                        </PopoverContent>
                                    </Popover>
                                    <Tooltip>
                                        <TooltipTrigger asChild><Button variant="text">Tooltip</Button></TooltipTrigger>
                                        <TooltipContent>
                                            Saved locally
                                            <TooltipArrow />
                                        </TooltipContent>
                                    </Tooltip>
                                    <MenuExamples />
                                    <BottomSheet>
                                        <BottomSheetTrigger asChild><Button variant="outlined">Sheet</Button></BottomSheetTrigger>
                                        <BottomSheetContent size="medium">
                                            <BottomSheetHandle />
                                            <BottomSheetHeader>
                                                <BottomSheetTitle>Share</BottomSheetTitle>
                                                <BottomSheetDescription>Send a copy to your team.</BottomSheetDescription>
                                            </BottomSheetHeader>
                                            <BottomSheetFooter>
                                                <BottomSheetClose asChild><Button>Done</Button></BottomSheetClose>
                                            </BottomSheetFooter>
                                        </BottomSheetContent>
                                    </BottomSheet>
                                </Inline>
                            <Usage code={`<Dialog>
  <DialogTrigger asChild><Button>Dialog</Button></DialogTrigger>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>Save changes</DialogTitle>
      <DialogDescription>Unsaved notes stay on this device.</DialogDescription>
    </DialogHeader>
    <DialogFooter><DialogClose asChild><Button variant="text">Close</Button></DialogClose></DialogFooter>
  </DialogContent>
</Dialog>
<AlertDialog>
  <AlertDialogTrigger asChild><Button variant="outlined">Alert</Button></AlertDialogTrigger>
  <AlertDialogContent>
    <AlertDialogHeader>
      <AlertDialogTitle>Delete file</AlertDialogTitle>
      <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
    </AlertDialogHeader>
    <AlertDialogFooter>
      <AlertDialogCancel>Cancel</AlertDialogCancel>
      <AlertDialogAction>Delete</AlertDialogAction>
    </AlertDialogFooter>
  </AlertDialogContent>
</AlertDialog>
<Popover>
  <PopoverAnchor />
  <PopoverTrigger asChild><Button variant="text">Popover</Button></PopoverTrigger>
  <PopoverContent>
    <PopoverClose>Close</PopoverClose>
    <PopoverArrow />
  </PopoverContent>
</Popover>
<Tooltip>
  <TooltipTrigger asChild><Button variant="text">Tooltip</Button></TooltipTrigger>
  <TooltipContent>Saved locally<TooltipArrow /></TooltipContent>
</Tooltip>
<BottomSheet>
  <BottomSheetTrigger asChild><Button variant="outlined">Sheet</Button></BottomSheetTrigger>
  <BottomSheetContent size="medium">
    <BottomSheetHandle />
    <BottomSheetHeader>
      <BottomSheetTitle>Share</BottomSheetTitle>
      <BottomSheetDescription>Send a copy to your team.</BottomSheetDescription>
    </BottomSheetHeader>
    <BottomSheetFooter><BottomSheetClose asChild><Button>Done</Button></BottomSheetClose></BottomSheetFooter>
  </BottomSheetContent>
</BottomSheet>`} />
</GallerySection>

                            <GallerySection id="avatar" title="Avatar">
                                <Inline gap="small" align="center">
                                    {controlSizes.map((size) => (
                                        <Avatar key={size} size={size}>
                                            <AvatarFallback>{size.slice(0, 1).toUpperCase()}</AvatarFallback>
                                        </Avatar>
                                    ))}
                                    <Avatar shape="rounded"><AvatarImage src={previewSrc} alt="Rounded" /><AvatarFallback>R</AvatarFallback></Avatar>
                                    <Avatar shape="square"><AvatarFallback>S</AvatarFallback></Avatar>
                                    <Avatar size="default"><AvatarFallback>D</AvatarFallback></Avatar>
                                </Inline>
                            <Usage code={`<Avatar size="medium"><AvatarFallback>M</AvatarFallback></Avatar>
<Avatar size="extraSmall"><AvatarFallback>E</AvatarFallback></Avatar>
<Avatar size="small"><AvatarFallback>S</AvatarFallback></Avatar>
<Avatar size="large"><AvatarFallback>L</AvatarFallback></Avatar>
<Avatar size="extraLarge"><AvatarFallback>E</AvatarFallback></Avatar>
<Avatar shape="rounded"><AvatarImage src={src} alt="Rounded" /><AvatarFallback>R</AvatarFallback></Avatar>
<Avatar shape="square"><AvatarFallback>S</AvatarFallback></Avatar>
<Avatar size="default"><AvatarFallback>D</AvatarFallback></Avatar>`} />
</GallerySection>

                            <GallerySection id="application" title="Application composition">
                                <PageShell
                                    navigationPlacement="start"
                                    header={<AppBar variant="small" headline={<Typography variant="title-large" as="span">Workspace</Typography>} actions={<Button variant="text">Publish</Button>} />}
                                    navigation={
                                        <NavigationRail label="Application" size="compact">
                                            <NavigationBarItem href="#application" icon={<PlusIcon />} label="Home" active />
                                            <NavigationBarItem href="#forms" icon={<PlusIcon />} label="Settings" />
                                        </NavigationRail>
                                    }
                                    footer={<StaticFooter position="static" scrollBehavior="none" justify="between"><Typography variant="label-medium">Static footer</Typography><Link href="#theme">Theme</Link></StaticFooter>}
                                    mainProps={{ id: "workspace-main" }}
                                >
                                    <Stack gap="medium">
                                        <Typography variant="headline-small" as="h2">Today</Typography>
                                        <Card variant="outlined">
                                            <CardHeader>
                                                <CardTitle>Release checklist</CardTitle>
                                                <CardDescription>Compose navigation, content, and actions without extra HTML.</CardDescription>
                                            </CardHeader>
                                            <CardContent>
                                                <List label="Checklist">
                                                    <ListItem headline="Review tokens" supporting="Color, type, and motion" selected />
                                                    <ListItem headline="Check RTL" supporting="Direction follows the page" />
                                                </List>
                                            </CardContent>
                                            <CardActions>
                                                <Button>Continue</Button>
                                                <Button variant="text">Later</Button>
                                            </CardActions>
                                        </Card>
                                    </Stack>
                                </PageShell>
                                <Footer position="sticky" scrollBehavior="hide-on-scroll" blur justify="between">
                                    <Typography variant="label-large">Hide on scroll</Typography>
                                    <Button variant="filled">New</Button>
                                </Footer>
                            <Usage code={`<PageShell
  navigationPlacement="start"
  header={<AppBar variant="small" headline="Workspace" actions={<Button variant="text">Publish</Button>} />}
  navigation={<NavigationRail label="Application" size="compact"><NavigationBarItem href="#application" icon={<PlusIcon />} label="Home" active /></NavigationRail>}
  footer={<Footer position="static" scrollBehavior="none"><Typography variant="label-medium">Static footer</Typography></Footer>}
>
  <Card variant="outlined">
    <CardHeader><CardTitle>Release checklist</CardTitle><CardDescription>Compose navigation and content.</CardDescription></CardHeader>
    <CardActions><Button>Continue</Button><Button variant="text">Later</Button></CardActions>
  </Card>
</PageShell>
<Footer position="sticky" scrollBehavior="hide-on-scroll" blur justify="between">
  <Typography variant="label-large">Hide on scroll</Typography>
  <Button>New</Button>
</Footer>`} />
</GallerySection>
                        </Stack>
        </Container>
    );
}

export { YakadShowcase, DocumentShell };
