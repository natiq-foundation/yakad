import { layoutTokens } from "./tokens";

/**
 * `layoutTokens.breakpoint` stores the minimum width of the next window class:
 * the compact token is where medium begins, medium is where expanded begins,
 * expanded is where large begins, and large is where extra-large begins.
 * One generated sheet owns those widths. Components read the flags below.
 */
const windowClassQueries = [
    { flag: "medium", width: layoutTokens.breakpoint.compact, enterFromCompact: true },
    { flag: "expanded", width: layoutTokens.breakpoint.medium, enterFromCompact: false },
    { flag: "large", width: layoutTokens.breakpoint.expanded, enterFromCompact: false },
    { flag: "extra-large", width: layoutTokens.breakpoint.large, enterFromCompact: false },
] as const;

export function createWindowClassCss(): string {
    const queries = windowClassQueries.map((query) => {
        const compactReset = query.enterFromCompact
            ? "\n        --yakad-window-compact: 0;"
            : "";

        return `@media (min-width: ${query.width}) {
    :where(html) {${compactReset}
        --yakad-window-${query.flag}: 1;
    }
}`;
    });

    return `/* Generated from layoutTokens.breakpoint. Components query yakad-window. */
:where(html) {
    container-name: yakad-window;
    container-type: normal;
    --yakad-window-compact: 1;
    --yakad-window-medium: 0;
    --yakad-window-expanded: 0;
    --yakad-window-large: 0;
    --yakad-window-extra-large: 0;
}

${queries.join("\n\n")}
`;
}
