import { Fragment, type ReactNode } from "react";
import {
    Box,
    Divider,
    Link,
    List,
    ListItem,
    Stack,
    Surface,
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    Typography,
    type TypographyVariant,
} from "@yakad/ui";
import type { Block, Inline, ListEntry } from "./markdown";
import { resolveDocLink } from "./registry";
import "./docs.css";

const headingVariants = ["h1", "h2", "h3", "h4", "h5", "h6"] as const;

function InlineContent({ nodes, variant }: { nodes: Inline[]; variant: TypographyVariant }) {
    return (
        <>
            {nodes.map((node, index) => {
                switch (node.t) {
                    case "text":
                        return <Fragment key={index}>{node.v}</Fragment>;
                    case "code":
                        return (
                            <code key={index} className="yakad-docs-inline-code" dir="ltr">
                                {node.v}
                            </code>
                        );
                    case "strong":
                        return (
                            <Typography key={index} as="strong" variant={variant} emphasized>
                                <InlineContent nodes={node.c} variant={variant} />
                            </Typography>
                        );
                    case "em":
                        return (
                            <Typography key={index} as="em" variant={variant}>
                                <InlineContent nodes={node.c} variant={variant} />
                            </Typography>
                        );
                    case "link": {
                        const target = resolveDocLink(node.href);
                        return (
                            <Link
                                key={index}
                                href={target.href}
                                {...(target.external ? { target: "_blank", rel: "noreferrer noopener" } : {})}
                            >
                                <InlineContent nodes={node.c} variant={variant} />
                            </Link>
                        );
                    }
                }
            })}
        </>
    );
}

function CodeBlock({ lang, code }: { lang: string; code: string }) {
    return (
        <Surface tone="surface-container-low" elevation={0}>
            <Box padding="medium">
                <Stack gap="extra-small">
                    {lang ? (
                        <Typography variant="label-small" color="muted">
                            {lang}
                        </Typography>
                    ) : null}
                    <pre className="yakad-docs-code" dir="ltr" tabIndex={0} aria-label={lang ? `${lang} code` : "Code"}>
                        <code>{code}</code>
                    </pre>
                </Stack>
            </Box>
        </Surface>
    );
}

function ListBlock({ ordered, items }: { ordered: boolean; items: ListEntry[] }) {
    return (
        <List ordered={ordered} density="compact">
            {items.map((item, index) => (
                <ListItem
                    key={index}
                    leading={
                        <Typography variant="label-large" as="span" color="muted" aria-hidden="true">
                            {ordered ? `${index + 1}.` : "•"}
                        </Typography>
                    }
                    headline={<InlineContent nodes={item.c} variant="body-large" />}
                    supporting={
                        item.children.length > 0 ? <Blocks blocks={item.children} nested /> : undefined
                    }
                />
            ))}
        </List>
    );
}

function TableBlock({ block }: { block: Extract<Block, { t: "table" }> }) {
    const alignStyle = (index: number) => {
        const align = block.align[index];
        return align ? { textAlign: align } : undefined;
    };
    return (
        <Table size="medium" containerLabel="Documentation table">
            <TableHeader>
                <TableRow>
                    {block.head.map((cell, index) => (
                        <TableHead key={index} style={alignStyle(index)}>
                            <InlineContent nodes={cell} variant="label-large" />
                        </TableHead>
                    ))}
                </TableRow>
            </TableHeader>
            <TableBody>
                {block.rows.map((row, rowIndex) => (
                    <TableRow key={rowIndex}>
                        {block.head.map((_, index) => (
                            <TableCell key={index} style={alignStyle(index)}>
                                <InlineContent nodes={row[index] ?? []} variant="body-medium" />
                            </TableCell>
                        ))}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
}

function BlockView({ block, nested }: { block: Block; nested: boolean }) {
    switch (block.t) {
        case "heading": {
            const variant = headingVariants[block.level - 1]!;
            const heading = (
                <Typography variant={variant}>
                    <InlineContent nodes={block.c} variant={variant} />
                </Typography>
            );
            if (block.level === 2 && !nested) {
                return (
                    <Stack gap="small">
                        <Divider />
                        {heading}
                    </Stack>
                );
            }
            return heading;
        }
        case "paragraph":
            return (
                <Typography variant="body-large">
                    <InlineContent nodes={block.c} variant="body-large" />
                </Typography>
            );
        case "code":
            return <CodeBlock lang={block.lang} code={block.v} />;
        case "list":
            return <ListBlock ordered={block.ordered} items={block.items} />;
        case "table":
            return <TableBlock block={block} />;
        case "quote":
            return (
                <Surface tone="surface-container-low" elevation={0}>
                    <Box padding="medium">
                        <Blocks blocks={block.c} nested />
                    </Box>
                </Surface>
            );
        case "hr":
            return <Divider />;
    }
}

function Blocks({ blocks, nested = false }: { blocks: Block[]; nested?: boolean }) {
    return (
        <Stack gap={nested ? "small" : "medium"}>
            {blocks.map((block, index) => (
                <BlockView key={index} block={block} nested={nested} />
            ))}
        </Stack>
    );
}

export function Markdown({ blocks }: { blocks: Block[] }): ReactNode {
    return <Blocks blocks={blocks} />;
}
