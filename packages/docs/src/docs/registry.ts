import { inlineToText, parseMarkdown, type Block } from "./markdown";

/**
 * Every Markdown file in /docs is a documentation page. The file name (without `.md`) is the
 * route parameter: `#/typography` renders docs/typography.md. Dropping a new file into /docs
 * adds a page; it appears under "More" until it is listed in `groupDefinitions` below.
 */
const sources = import.meta.glob("../../docs/*.md", {
    query: "?raw",
    import: "default",
    eager: true,
}) as Record<string, string>;

export interface DocEntry {
    slug: string;
    /** Short name for navigation. */
    label: string;
    /** First heading of the Markdown file. */
    title: string;
    /** First paragraph of the Markdown file, as plain text. */
    summary: string;
    blocks: Block[];
}

export interface DocGroup {
    id: string;
    title: string;
    docs: DocEntry[];
}

const labels: Record<string, string> = {
    "zero-html-architecture": "Zero-HTML architecture",
    "component-api": "Component API contract",
    "release-and-ssr": "Release and SSR",
    "design-foundations": "Design foundations",
    "color-engine": "Color engine",
    typography: "Typography",
    "layout-system": "Layout system",
    "application-layout": "Application layout",
    "actions-navigation": "Actions and navigation",
    "core-components": "Core components",
    "form-system": "Forms and selection",
    "overlay-system": "Overlays",
    "feedback-data-display": "Feedback and data display",
    "component-refactoring": "Component refactoring",
};

const groupDefinitions: Array<{ id: string; title: string; slugs: string[] }> = [
    { id: "architecture", title: "Architecture", slugs: ["zero-html-architecture", "component-api", "release-and-ssr"] },
    { id: "foundations", title: "Foundations", slugs: ["design-foundations", "color-engine", "typography"] },
    { id: "layout", title: "Layout and navigation", slugs: ["layout-system", "application-layout", "actions-navigation"] },
    {
        id: "components",
        title: "Components",
        slugs: ["core-components", "form-system", "overlay-system", "feedback-data-display", "component-refactoring"],
    },
];

/** Which guides describe each section of the gallery. Keys are the gallery section ids. */
export const sectionDocs: Record<string, string[]> = {
    theme: ["color-engine", "design-foundations"],
    typography: ["typography"],
    layout: ["layout-system"],
    primitives: ["zero-html-architecture", "component-api"],
    actions: ["core-components", "actions-navigation"],
    navigation: ["actions-navigation", "application-layout"],
    cards: ["core-components"],
    feedback: ["feedback-data-display"],
    data: ["feedback-data-display", "actions-navigation"],
    forms: ["form-system"],
    overlays: ["overlay-system"],
    avatar: ["component-refactoring"],
    application: ["application-layout", "release-and-ssr"],
};

/** Gallery section titles, used for the "See it in the showcase" links on documentation pages. */
export const sectionTitles: Record<string, string> = {
    theme: "Theme, color, and tokens",
    typography: "Typography",
    layout: "Layout",
    primitives: "Primitives",
    actions: "Actions",
    navigation: "Navigation",
    cards: "Cards",
    feedback: "Feedback",
    data: "Lists, tables, and carousel",
    forms: "Forms",
    overlays: "Overlays",
    avatar: "Avatar",
    application: "Application composition",
};

function buildEntry(path: string, source: string): DocEntry {
    const slug = path.replace(/^.*\//, "").replace(/\.md$/, "");
    const blocks = parseMarkdown(source);
    const heading = blocks.find((block) => block.t === "heading");
    const paragraph = blocks.find((block) => block.t === "paragraph");
    const title = heading && heading.t === "heading" ? inlineToText(heading.c) : slug;
    const summary = paragraph && paragraph.t === "paragraph" ? inlineToText(paragraph.c) : "";
    return { slug, label: labels[slug] ?? title, title, summary, blocks };
}

const entries = new Map<string, DocEntry>(
    Object.entries(sources)
        .map(([path, source]) => buildEntry(path, source))
        .sort((a, b) => a.slug.localeCompare(b.slug))
        .map((entry) => [entry.slug, entry]),
);

export const docs: DocEntry[] = [...entries.values()];

export function getDoc(slug: string): DocEntry | undefined {
    return entries.get(slug);
}

export const docGroups: DocGroup[] = (() => {
    const placed = new Set<string>();
    const groups: DocGroup[] = groupDefinitions
        .map((group) => ({
            id: group.id,
            title: group.title,
            docs: group.slugs.flatMap((slug) => {
                const entry = entries.get(slug);
                if (!entry) return [];
                placed.add(slug);
                return [entry];
            }),
        }))
        .filter((group) => group.docs.length > 0);
    const rest = docs.filter((entry) => !placed.has(entry.slug));
    if (rest.length > 0) groups.push({ id: "more", title: "More", docs: rest });
    return groups;
})();

/** Reading order across all groups, used for previous and next links. */
export const docOrder: DocEntry[] = docGroups.flatMap((group) => group.docs);

export function docHref(slug: string) {
    return `#/${slug}`;
}

export function getSectionDocs(sectionId: string): DocEntry[] {
    return (sectionDocs[sectionId] ?? []).flatMap((slug) => {
        const entry = entries.get(slug);
        return entry ? [entry] : [];
    });
}

/**
 * Turns a link written inside a Markdown file into an application link. `./layout-system.md`
 * becomes `#/layout-system`; everything else is returned unchanged.
 */
export function resolveDocLink(href: string): { href: string; external: boolean } {
    if (/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(href)) return { href, external: true };
    const match = /(?:^|\/)([\w-]+)\.md(?:#.*)?$/.exec(href);
    if (match && entries.has(match[1]!)) return { href: docHref(match[1]!), external: false };
    return { href, external: false };
}
