/**
 * Small Markdown parser for the YAKAD docs. It covers what the files in /docs use: headings,
 * paragraphs, fenced code, flat and nested lists, tables, block quotes, rules, and the inline
 * forms code, bold, italic, and links. It returns a plain tree; rendering lives in Markdown.tsx.
 */

export type Inline =
    | { t: "text"; v: string }
    | { t: "code"; v: string }
    | { t: "strong"; c: Inline[] }
    | { t: "em"; c: Inline[] }
    | { t: "link"; href: string; c: Inline[] };

export type TableAlign = "left" | "center" | "right" | null;

export interface ListEntry {
    c: Inline[];
    children: Block[];
}

export type Block =
    | { t: "heading"; level: 1 | 2 | 3 | 4 | 5 | 6; c: Inline[] }
    | { t: "paragraph"; c: Inline[] }
    | { t: "code"; lang: string; v: string }
    | { t: "list"; ordered: boolean; items: ListEntry[] }
    | { t: "table"; head: Inline[][]; align: TableAlign[]; rows: Inline[][][] }
    | { t: "quote"; c: Block[] }
    | { t: "hr" };

const ESCAPABLE = /[\\`*_{}[\]()#+\-.!|>~]/;
const LIST_ITEM = /^(\s*)([-*+]|\d+[.)])\s+(.*)$/;
const HEADING = /^(#{1,6})\s+(.*?)(?:\s+#+)?\s*$/;
const FENCE = /^(\s*)(`{3,}|~{3,})\s*([\w+-]*)/;
const RULE = /^\s*([-*_])(?:\s*\1){2,}\s*$/;
const TABLE_SEPARATOR = /^\s*\|?\s*:?-{3,}:?\s*(?:\|\s*:?-{3,}:?\s*)*\|?\s*$/;

export function parseInline(src: string): Inline[] {
    const out: Inline[] = [];
    let buffer = "";
    const flush = () => {
        if (buffer) {
            out.push({ t: "text", v: buffer });
            buffer = "";
        }
    };
    let i = 0;
    while (i < src.length) {
        const ch = src[i]!;
        if (ch === "\\" && i + 1 < src.length && ESCAPABLE.test(src[i + 1]!)) {
            buffer += src[i + 1];
            i += 2;
            continue;
        }
        if (ch === "`") {
            let run = 1;
            while (src[i + run] === "`") run++;
            const fence = "`".repeat(run);
            const end = src.indexOf(fence, i + run);
            if (end > -1) {
                flush();
                out.push({ t: "code", v: src.slice(i + run, end).replace(/^ (.*) $/s, "$1") });
                i = end + run;
                continue;
            }
        }
        if (ch === "[") {
            const match = /^\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/.exec(src.slice(i));
            if (match) {
                flush();
                out.push({ t: "link", href: match[2]!, c: parseInline(match[1]!) });
                i += match[0].length;
                continue;
            }
        }
        if (ch === "*" && src[i + 1] === "*") {
            const end = src.indexOf("**", i + 2);
            if (end > i + 2) {
                flush();
                out.push({ t: "strong", c: parseInline(src.slice(i + 2, end)) });
                i = end + 2;
                continue;
            }
        }
        if (ch === "*" || ch === "_") {
            const before = src[i - 1] ?? " ";
            const next = src[i + 1] ?? " ";
            const boundaryOk = ch === "*" || !/\w/.test(before);
            if (boundaryOk && !/\s/.test(next)) {
                const end = src.indexOf(ch, i + 1);
                if (end > i + 1 && !/\s/.test(src[end - 1]!)) {
                    flush();
                    out.push({ t: "em", c: parseInline(src.slice(i + 1, end)) });
                    i = end + 1;
                    continue;
                }
            }
        }
        buffer += ch;
        i++;
    }
    flush();
    return out;
}

function indentOf(line: string) {
    return line.length - line.trimStart().length;
}

function startsBlock(line: string) {
    return HEADING.test(line) || FENCE.test(line) || LIST_ITEM.test(line) || /^\s*>/.test(line) || RULE.test(line);
}

function splitRow(line: string): string[] {
    let row = line.trim();
    if (row.startsWith("|")) row = row.slice(1);
    if (row.endsWith("|") && !row.endsWith("\\|")) row = row.slice(0, -1);
    const cells: string[] = [];
    let cell = "";
    let inCode = false;
    for (let i = 0; i < row.length; i++) {
        const ch = row[i]!;
        if (ch === "`") inCode = !inCode;
        if (ch === "\\" && row[i + 1] === "|") {
            cell += "|";
            i++;
            continue;
        }
        if (ch === "|" && !inCode) {
            cells.push(cell.trim());
            cell = "";
            continue;
        }
        cell += ch;
    }
    cells.push(cell.trim());
    return cells;
}

function parseList(lines: string[], start: number): [Block, number] {
    const first = LIST_ITEM.exec(lines[start]!)!;
    const baseIndent = first[1]!.length;
    const ordered = /\d/.test(first[2]!);
    const items: ListEntry[] = [];
    let i = start;

    while (i < lines.length) {
        const match = LIST_ITEM.exec(lines[i]!);
        if (!match || match[1]!.length !== baseIndent || /\d/.test(match[2]!) !== ordered) break;

        const body: string[] = [];
        i++;
        while (i < lines.length) {
            const line = lines[i]!;
            if (!line.trim()) {
                // A blank line stays inside the item only when an indented line follows it.
                let next = i + 1;
                while (next < lines.length && !lines[next]!.trim()) next++;
                if (next < lines.length && indentOf(lines[next]!) > baseIndent) {
                    body.push("");
                    i++;
                    continue;
                }
                break;
            }
            if (indentOf(line) > baseIndent) {
                body.push(line);
                i++;
                continue;
            }
            break;
        }

        const indents = body.filter((line) => line.trim()).map(indentOf);
        const dedent = indents.length ? Math.min(...indents) : 0;
        const blocks = parseBlocks([match[3]!, ...body.map((line) => line.slice(Math.min(dedent, indentOf(line))))]);
        const head = blocks[0];
        if (head && head.t === "paragraph") {
            items.push({ c: head.c, children: blocks.slice(1) });
        } else {
            items.push({ c: [], children: blocks });
        }

        // Skip blank lines between items of the same list.
        let peek = i;
        while (peek < lines.length && !lines[peek]!.trim()) peek++;
        if (peek > i && peek < lines.length) {
            const nextItem = LIST_ITEM.exec(lines[peek]!);
            if (nextItem && nextItem[1]!.length === baseIndent && /\d/.test(nextItem[2]!) === ordered) i = peek;
        }
    }
    return [{ t: "list", ordered, items }, i];
}

function parseBlocks(lines: string[]): Block[] {
    const blocks: Block[] = [];
    let i = 0;
    while (i < lines.length) {
        const line = lines[i]!;
        if (!line.trim()) {
            i++;
            continue;
        }

        const fence = FENCE.exec(line);
        if (fence) {
            const marker = fence[2]!;
            const indent = fence[1]!.length;
            const body: string[] = [];
            i++;
            while (i < lines.length && !lines[i]!.trimStart().startsWith(marker)) {
                body.push(lines[i]!.slice(Math.min(indent, indentOf(lines[i]!))));
                i++;
            }
            i++;
            blocks.push({ t: "code", lang: fence[3] ?? "", v: body.join("\n") });
            continue;
        }

        const heading = HEADING.exec(line);
        if (heading) {
            blocks.push({ t: "heading", level: heading[1]!.length as 1 | 2 | 3 | 4 | 5 | 6, c: parseInline(heading[2]!) });
            i++;
            continue;
        }

        if (RULE.test(line)) {
            blocks.push({ t: "hr" });
            i++;
            continue;
        }

        if (line.includes("|") && i + 1 < lines.length && TABLE_SEPARATOR.test(lines[i + 1]!)) {
            const head = splitRow(line).map(parseInline);
            const align = splitRow(lines[i + 1]!).map((cell): TableAlign => {
                const left = cell.startsWith(":");
                const right = cell.endsWith(":");
                return left && right ? "center" : right ? "right" : left ? "left" : null;
            });
            const rows: Inline[][][] = [];
            i += 2;
            while (i < lines.length && lines[i]!.trim() && lines[i]!.includes("|")) {
                rows.push(splitRow(lines[i]!).map(parseInline));
                i++;
            }
            blocks.push({ t: "table", head, align, rows });
            continue;
        }

        if (/^\s*>/.test(line)) {
            const quoted: string[] = [];
            while (i < lines.length && /^\s*>/.test(lines[i]!)) {
                quoted.push(lines[i]!.replace(/^\s*>\s?/, ""));
                i++;
            }
            blocks.push({ t: "quote", c: parseBlocks(quoted) });
            continue;
        }

        if (LIST_ITEM.test(line)) {
            const [list, next] = parseList(lines, i);
            blocks.push(list);
            i = next;
            continue;
        }

        const text: string[] = [];
        while (i < lines.length && lines[i]!.trim() && !startsBlock(lines[i]!)) {
            text.push(lines[i]!.trim());
            i++;
        }
        if (text.length === 0) {
            // A line that looks like a block start but did not parse as one; keep it as text.
            text.push(line.trim());
            i++;
        }
        blocks.push({ t: "paragraph", c: parseInline(text.join(" ")) });
    }
    return blocks;
}

export function parseMarkdown(src: string): Block[] {
    return parseBlocks(src.replace(/\r\n?/g, "\n").split("\n"));
}

export function inlineToText(nodes: Inline[]): string {
    return nodes
        .map((node) => {
            if (node.t === "text" || node.t === "code") return node.v;
            return inlineToText(node.c);
        })
        .join("");
}
