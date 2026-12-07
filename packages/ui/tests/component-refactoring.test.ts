import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");

const avatarSource = read("src/Avatar/Avatar.tsx");
const avatarCss = read("src/Avatar/Avatar.module.css");
const inputSource = read("src/Input/Input.tsx");
const inputCss = read("src/Input/Input.module.css");
const labelSource = read("src/Label/Label.tsx");
const labelCss = read("src/Label/Label.module.css");
const tableSource = read("src/Table/Table.tsx");
const tableCss = read("src/Table/Table.module.css");
const svgIconSource = read("src/SvgIcon/SvgIcon.tsx");
const svgIconCss = read("src/SvgIcon/SvgIcon.module.css");
const dividerSource = read("src/Divider/Divider.tsx");
const dividerCss = read("src/Divider/Divider.module.css");
const hrSource = read("src/Hr/Hr.tsx");
const textFieldSource = read("src/Text/TextField.tsx");
const packageJson = JSON.parse(read("package.json")) as {
    dependencies: Record<string, string>;
    scripts: Record<string, string>;
};

test("Avatar uses CSS Modules and exposes token-backed sizes and shapes", () => {
    assert.match(avatarSource, /from "\.\/Avatar\.module\.css"/);
    assert.match(avatarSource, /React\.forwardRef/);
    for (const variant of ["extraSmall", "small", "medium", "large", "extraLarge"]) {
        assert.match(avatarSource, new RegExp(`${variant}: styles\\.`));
    }
    for (const shape of ["circular", "rounded", "square"]) {
        assert.match(avatarSource, new RegExp(`${shape}: styles\\.`));
    }
    assert.match(avatarCss, /--md-sys-shape-corner-full/);
    assert.doesNotMatch(avatarSource, /\b(?:flex|shrink-0|rounded-full|size-full|bg-muted|text-muted-foreground)\b/);
});

test("Input is a server-compatible forwarded native input with package styles", () => {
    assert.doesNotMatch(inputSource, /^\s*["']use client["']/);
    assert.match(inputSource, /forwardRef<HTMLInputElement, InputProps>/);
    assert.match(inputSource, /from "\.\/Input\.module\.css"/);
    assert.match(inputCss, /--md-sys-color-on-surface/);
    assert.match(inputCss, /:focus-visible/);
    assert.match(inputCss, /:disabled/);
    assert.doesNotMatch(inputSource, /\b(?:flex|w-full|rounded-md|border|px-3|text-sm|shadow-sm|focus-visible:ring)\b/);
});

test("Label uses CSS Modules and supports size and disabled states", () => {
    assert.match(labelSource, /React\.forwardRef/);
    assert.match(labelSource, /from "\.\/Label\.module\.css"/);
    assert.match(labelCss, /--md-sys-typescale-label-large/);
    assert.match(labelCss, /data-disabled/);
    assert.doesNotMatch(labelSource, /peer-disabled:|text-sm|font-medium|leading-none/);
});

test("Table subcomponents use CSS Modules and no Tailwind utilities", () => {
    assert.match(tableSource, /from "\.\/Table\.module\.css"/);
    for (const component of ["Table", "TableHeader", "TableBody", "TableFooter", "TableRow", "TableHead", "TableCell", "TableCaption"]) {
        assert.match(tableSource, new RegExp(`const ${component} = React\\.forwardRef`));
    }
    assert.match(tableSource, /containerLabel\?: string/);
    assert.match(tableSource, /stickyHeader\?: boolean/);
    assert.match(tableSource, /containerMaxHeight\?: React\.CSSProperties/);
    assert.match(tableCss, /overflow-x: auto/);
    assert.match(tableCss, /data-sticky-header/);
    assert.match(tableCss, /surface-container-low/);
    assert.doesNotMatch(tableSource, /\b(?:relative|w-full|overflow-auto|caption-bottom|text-sm|border-b|text-left|align-middle|font-medium)\b/);
});

test("SvgIcon forwards a span ref and sizes itself without a consumer style", () => {
    assert.match(svgIconSource, /forwardRef<HTMLSpanElement, SvgIconProps>/);
    assert.match(svgIconSource, /--yakad-svg-icon-size/);
    assert.match(svgIconCss, /:global\(svg\)/);
    assert.doesNotMatch(svgIconSource, /ref\?: React\.Ref/);
});

test("Hr preserves native semantics while sharing Divider styles", () => {
    assert.match(hrSource, /dividerVariants/);
    assert.match(hrSource, /<hr/);
    assert.match(hrSource, /forwardRef<HTMLHRElement/);
    assert.match(hrSource, /@deprecated/);
    assert.equal(existsSync("src/Hr/Hr.module.css"), false);
    for (const variant of ["solid", "dotted", "dashed", "shortLine"]) {
        assert.match(dividerSource, new RegExp(`${variant}: styles\\.`));
    }
    assert.ok(dividerSource.includes('"data-slot"?: string'));
    assert.match(dividerSource, /"data-slot": dataSlot = "divider"/);
    assert.ok(dividerSource.includes("data-slot={dataSlot}"));
    assert.match(dividerCss, /border-inline-start/);
});

test("TextField links supporting and error messages to its input", () => {
    assert.match(textFieldSource, /hasSupportingText/);
    assert.match(textFieldSource, /aria-describedby=\{describedBy\}/);
    assert.match(textFieldSource, /aria-errormessage=/);
    assert.match(textFieldSource, /data-readonly=/);
});

test("unused utility and primitive runtime dependencies are removed", () => {
    for (const dependency of [
        "clsx",
        "tailwind-merge",
        "@radix-ui/react-navigation-menu",
        "@radix-ui/react-separator",
    ]) {
        assert.equal(packageJson.dependencies[dependency], undefined);
    }
    assert.match(packageJson.scripts["test:tokens"], /component-refactoring\.test\.ts/);
});
