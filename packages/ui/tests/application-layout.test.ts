import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";

const source = (path: string) => readFileSync(path, "utf8");

test("AppBar supports automatic scroll elevation without breaking controlled scrolled state", () => {
    const tsx = source("src/Layout/AppBar/AppBar.tsx");
    const css = source("src/Layout/AppBar/AppBar.module.css");
    assert.match(tsx, /trackScroll\?/);
    assert.match(tsx, /scrollTarget\?/);
    assert.match(tsx, /scrollThreshold\?/);
    assert.match(tsx, /addEventListener\("scroll".*passive: true/s);
    assert.match(tsx, /scrolled \?\? \(trackScroll && trackedScroll\)/);
    assert.match(tsx, /data-scrolled=/);
    assert.match(css, /\.scrolled/);
});

test("NavigationRail composes the vertical navigation pattern with an accessible label", () => {
    const tsx = source("src/Layout/NavigationRail/NavigationRail.tsx");
    const css = source("src/Layout/NavigationRail/NavigationRail.module.css");
    assert.match(tsx, /<NavigationBar[\s\S]*orientation="vertical"/);
    assert.match(tsx, /aria-label=\{label\}/);
    assert.match(tsx, /<NavigationBarList>/);
    assert.match(tsx, /header\?/);
    assert.match(tsx, /footer\?/);
    assert.match(css, /width: 80px/);
});

test("NavigationDrawer uses the native modal dialog top layer and controlled open state", () => {
    const tsx = source("src/Layout/NavigationDrawer/NavigationDrawer.tsx");
    assert.match(tsx, /dialog\.showModal\(\)/);
    assert.match(tsx, /dialog\.close\(\)/);
    assert.match(tsx, /onOpenChange: \(open: boolean\) => void/);
    assert.match(tsx, /aria-modal="true"/);
    assert.match(tsx, /aria-labelledby=\{titleId\}/);
    assert.match(tsx, /onClose=\{handleClose\}/);
    assert.match(tsx, /closeOnScrimClick/);
});

test("NavigationDrawer styles use semantic surface, elevation, and logical placement tokens", () => {
    const css = source("src/Layout/NavigationDrawer/NavigationDrawer.module.css");
    assert.match(css, /--md-sys-color-surface-container-low/);
    assert.match(css, /--md-sys-elevation-level3/);
    assert.match(css, /inset-inline-start/);
    assert.match(css, /inset-inline-end/);
    assert.match(css, /prefers-reduced-motion/);
});

test("NavigationDrawer has compact, medium, and expanded width contracts", () => {
    const css = source("src/Layout/NavigationDrawer/NavigationDrawer.module.css");
    for (const size of ["compact", "medium", "expanded"]) {
        assert.ok(css.includes(`data-size=\"${size}\"`), `missing ${size} size`);
    }
});

test("PageShell provides semantic main content and composable application regions", () => {
    const tsx = source("src/Layout/PageShell/PageShell.tsx");
    assert.match(tsx, /header\?/);
    assert.match(tsx, /navigation\?/);
    assert.match(tsx, /footer\?/);
    assert.match(tsx, /<main/);
    assert.match(tsx, /mainProps\?/);
    assert.match(tsx, /data-navigation-placement/);
});

test("PageShell supports navigation at logical start and end", () => {
    const css = source("src/Layout/PageShell/PageShell.module.css");
    assert.match(css, /data-navigation-placement=\"start\"/);
    assert.match(css, /data-navigation-placement=\"end\"/);
    assert.match(css, /grid-template-areas/);
    assert.match(css, /minmax\(0, 1fr\)/);
});

test("application layout exports are available from the package root", () => {
    const layout = source("src/Layout/index.ts");
    const root = source("src/index.ts");
    const client = source("src/client.ts");
    assert.ok(layout.includes("./PageShell"), "missing PageShell export");
    assert.ok(client.includes("./Layout/NavigationRail"), "missing NavigationRail client export");
    assert.ok(client.includes("./Layout/NavigationDrawer"), "missing NavigationDrawer client export");
    assert.match(root, /export \* from "\.\/Layout"/);
});
