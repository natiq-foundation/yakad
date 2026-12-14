import { strict as assert } from "node:assert";
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";

const source = (path: string) => readFileSync(path, "utf8");

test("the package root exports the zero-HTML document and typography APIs", () => {
    const root = source("src/index.ts");
    assert.match(root, /export \* from "\.\/Document"/);
    assert.match(root, /export \* from "\.\/Typography"/);
});

test("the complete core and semantic layout APIs are exported", () => {
    const layout = source("src/Layout/index.ts");
    for (const component of [
        "AspectRatio", "Box", "Center", "Container", "Flex", "Grid", "Main",
        "Semantic", "Spacer", "PageShell",
    ]) {
        assert.ok(layout.includes(`"./${component}"`), `missing layout export ${component}`);
    }
    const client = source("src/client.ts");
    for (const component of ["Footer", "NavigationRail", "NavigationDrawer", "AppBar"]) {
        assert.ok(client.includes(component), `missing client layout export ${component}`);
    }

    const flex = source("src/Layout/Flex/index.ts");
    for (const component of ["Flex", "Row", "Column", "Stack", "Inline"]) {
        assert.ok(flex.includes(component), `missing Flex export ${component}`);
    }
});

test("all new public layout components have CSS Modules and entry points", () => {
    const files = [
        "src/Layout/AspectRatio/AspectRatio.tsx", "src/Layout/AspectRatio/AspectRatio.module.css", "src/Layout/AspectRatio/index.ts",
        "src/Layout/Box/Box.tsx", "src/Layout/Box/Box.module.css", "src/Layout/Box/index.ts",
        "src/Layout/Center/Center.tsx", "src/Layout/Center/Center.module.css", "src/Layout/Center/index.ts",
        "src/Layout/Spacer/Spacer.tsx", "src/Layout/Spacer/Spacer.module.css", "src/Layout/Spacer/index.ts",
        "src/Layout/Semantic/Semantic.tsx", "src/Layout/Semantic/Semantic.module.css", "src/Layout/Semantic/index.ts",
        "src/Typography/Typography.tsx", "src/Typography/Typography.module.css", "src/Typography/index.ts",
        "src/Document/YakadDocument.tsx", "src/Document/YakadThemeHead.tsx", "src/Document/index.ts",
    ];

    for (const file of files) assert.ok(existsSync(file), `missing ${file}`);
});

test("YakadDocument is server-compatible and provides the document root", () => {
    const document = source("src/Document/YakadDocument.tsx");
    assert.match(document, /<html/);
    assert.match(document, /<head>/);
    assert.match(document, /<body/);
    assert.match(document, /<ThemeScript/);
    assert.doesNotMatch(document, /^\s*["']use client["']/);
});

test("components using effects declare client boundaries", () => {
    for (const file of [
        "src/Button/Button.tsx",
        "src/ButtonGroup/ButtonGroup.tsx",
        "src/Card/CardInteractive.tsx",
        "src/Text/TextField.tsx",
        "src/CheckBox/CheckBox.tsx",
        "src/Radio/Radio.tsx",
        "src/Label/Label.tsx",
        "src/Avatar/Avatar.tsx",
        "src/Navigation/Navigation.tsx",
        "src/Layout/AppBar/AppBar.tsx",
        "src/Layout/Footer/FooterScroll.tsx",
        "src/Layout/NavigationDrawer/NavigationDrawer.tsx",
    ]) {
        assert.match(source(file), /^"use client";/, `${file} must declare a client boundary`);
    }
});

test("public layout and typography do not require consumer class or style props", () => {
    for (const file of [
        "src/Typography/Typography.tsx",
        "src/Layout/Box/Box.tsx",
        "src/Layout/Center/Center.tsx",
        "src/Layout/Spacer/Spacer.tsx",
        "src/Layout/Semantic/Semantic.tsx",
    ]) {
        const text = source(file);
        assert.match(text, /ComponentPropsWithoutRef|HTMLAttributes/);
    }
});

test("static primitives remain server-compatible without unnecessary client boundaries", () => {
    for (const file of [
        "src/Input/Input.tsx",
        "src/Card/Card.tsx",
        "src/Layout/Footer/Footer.tsx",
        "src/Table/Table.tsx",
        "src/SvgIcon/SvgIcon.tsx",
        "src/Divider/Divider.tsx",
        "src/Hr/Hr.tsx",
    ]) {
        assert.doesNotMatch(source(file), /^\s*["']use client["']/, `${file} should remain server-compatible`);
    }
});
