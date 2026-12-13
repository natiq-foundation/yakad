import { strict as assert } from "node:assert";
import { readFileSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { test } from "node:test";

const nodeRequire = createRequire(import.meta.url);

test("TextField, Select, and Switch render inside an RTL container", async () => {
    const esbuild = nodeRequire("esbuild") as typeof import("esbuild");
    const outfile = join(process.cwd(), "tests/.rtl-render.cjs");

    await esbuild.build({
        stdin: {
            contents: `
                import { renderToStaticMarkup } from "react-dom/server";
                import { TextField } from "./src/Text/TextField.tsx";
                import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./src/Select/Select.tsx";
                import { Switch } from "./src/Switch/Switch.tsx";

                export const html = renderToStaticMarkup(
                    <div dir="rtl">
                        <TextField label="نام" />
                        <Select>
                            <SelectTrigger>
                                <SelectValue placeholder="انتخاب" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="one">یک</SelectItem>
                            </SelectContent>
                        </Select>
                        <Switch aria-label="فعال" />
                    </div>,
                );
            `,
            resolveDir: process.cwd(),
            loader: "tsx",
        },
        bundle: true,
        format: "cjs",
        platform: "node",
        outfile,
        jsx: "automatic",
        plugins: [
            {
                name: "css-modules",
                setup(build) {
                    build.onLoad({ filter: /\.css$/ }, () => ({
                        contents: "const classes = new Proxy({}, { get(_target, key) { return typeof key === 'string' ? key : undefined; } }); export default classes;",
                        loader: "js",
                    }));
                },
            },
        ],
    });

    let html = "";
    try {
        const rendered = nodeRequire(outfile) as { html: string };
        html = rendered.html;
    } finally {
        rmSync(outfile, { force: true });
    }

    assert.match(html, /^<div dir="rtl">/);
    assert.match(html, /<label[^>]*>نام/);
    assert.match(html, /انتخاب/);
    assert.match(html, /data-slot="select-trigger"/);
    assert.match(html, /role="switch"/);
    assert.match(html, /aria-label="فعال"/);
});

test("TextField label origin and select item padding follow writing direction", () => {
    const textField = readFileSync("src/Text/TextField.module.css", "utf8");
    const forms = readFileSync("src/FormControls.module.css", "utf8");

    assert.match(textField, /transform-origin:\s*top left;/);
    assert.match(textField, /transform-origin:\s*top inset-inline-start;/);
    assert.match(textField, /:dir\(rtl\) \.label \{[^}]*transform-origin:\s*top right;/);
    assert.match(forms, /\.selectItem \{[^}]*padding-inline:\s*12px 36px;/);
    assert.doesNotMatch(forms, /padding:\s*0 36px 0 12px/);
    assert.match(forms, /:dir\(rtl\) \.switchRoot\[data-state="checked"\] \.switchThumb \{[^}]*translateX\(-18px\)/);
    const badge = readFileSync("src/Badge/Badge.module.css", "utf8");
    assert.match(badge, /\.badge \{[^}]*transform:\s*translate\(35%, -35%\);/);
    assert.match(badge, /:dir\(rtl\) \.badge \{[^}]*transform:\s*translate\(-35%, -35%\);/);
    assert.match(badge, /:dir\(rtl\) \.badge\.noOverlap \{[^}]*transform:\s*none;/);
});
