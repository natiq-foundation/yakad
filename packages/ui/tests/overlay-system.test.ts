import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";

const read = (path: string) => readFileSync(path, "utf8");
const packageJson = JSON.parse(read("package.json")) as {
    dependencies: Record<string, string>;
    scripts: Record<string, string>;
};
const rootExports = read("src/client.ts");
const overlayCss = read("src/Overlay/Overlay.module.css");
const overlayTokens = read("src/Theme/component/Overlay/tokens.ts");
const componentTokens = read("src/Theme/component/css-tokens.ts");
const themeGenerator = read("src/Theme/generator.ts");

const components = [
    { name: "Dialog", file: "src/Dialog/Dialog.tsx", entry: "src/Dialog/index.ts", primitive: "@radix-ui/react-dialog" },
    { name: "AlertDialog", file: "src/AlertDialog/AlertDialog.tsx", entry: "src/AlertDialog/index.ts", primitive: "@radix-ui/react-alert-dialog" },
    { name: "Popover", file: "src/Popover/Popover.tsx", entry: "src/Popover/index.ts", primitive: "@radix-ui/react-popover" },
    { name: "Menu", file: "src/Menu/Menu.tsx", entry: "src/Menu/index.ts", primitive: "@radix-ui/react-dropdown-menu" },
    { name: "Tooltip", file: "src/Tooltip/Tooltip.tsx", entry: "src/Tooltip/index.ts", primitive: "@radix-ui/react-tooltip" },
    { name: "BottomSheet", file: "src/BottomSheet/BottomSheet.tsx", entry: "src/BottomSheet/index.ts", primitive: "@radix-ui/react-dialog" },
];

test("all overlay components use explicit client boundaries and Radix behavior primitives", () => {
    for (const component of components) {
        const source = read(component.file);
        assert.match(source, /^"use client";/, `${component.name} must declare a client boundary`);
        assert.ok(source.includes(component.primitive), `${component.name} must use its Radix primitive`);
        assert.match(source, /Overlay\.module\.css/, `${component.name} must use package overlay styles`);
        assert.ok(existsSync(component.entry), `${component.name} must have a public entry point`);
        assert.ok(rootExports.includes(`export * from "./${component.name}";`), `${component.name} must be exported from @yakad/ui/client`);
    }
});

test("overlay primitives declare their Radix dependencies", () => {
    for (const dependency of [
        "@radix-ui/react-dialog",
        "@radix-ui/react-alert-dialog",
        "@radix-ui/react-popover",
        "@radix-ui/react-dropdown-menu",
        "@radix-ui/react-tooltip",
    ]) {
        assert.ok(packageJson.dependencies[dependency], `${dependency} must be a runtime dependency`);
    }
});

test("overlay content owns its portal and scrim so consumers do not need HTML wrappers", () => {
    for (const component of ["Dialog", "AlertDialog", "BottomSheet"]) {
        const source = read(components.find((item) => item.name === component)!.file);
        assert.match(source, /\.Portal>/, `${component} content must portal to the document layer`);
        assert.match(source, /\.Overlay/, `${component} content must include a scrim`);
    }
    for (const component of ["Popover", "Menu", "Tooltip"]) {
        const source = read(components.find((item) => item.name === component)!.file);
        assert.match(source, /\.Portal>/, `${component} content must portal to the document layer`);
    }
});

test("overlay styling uses semantic Material roles, motion tokens, and reduced-motion support", () => {
    for (const token of [
        "--md-sys-color-surface-container",
        "--md-sys-color-on-surface",
        "--md-sys-color-outline-variant",
        "--md-sys-shape-corner-extra-large",
        "--md-sys-elevation-level3",
        "--md-sys-motion-duration-medium2",
        "--md-sys-motion-easing-emphasized-decelerate",
    ]) {
        assert.ok(overlayCss.includes(token), `overlay styles must reference ${token}`);
    }
    assert.match(overlayCss, /@container yakad-window style\(--yakad-window-compact: 1\)/);
    assert.doesNotMatch(overlayCss, /@media\s*\(\s*max-width:\s*40rem\s*\)/);
    assert.match(overlayCss, /prefers-reduced-motion/);
    assert.match(overlayCss, /forced-colors/);
    assert.match(overlayCss, /env\(safe-area-inset-bottom/);
});

test("overlay components expose stable data slots and accessible primitive composition", () => {
    const dialog = read("src/Dialog/Dialog.tsx");
    const alertDialog = read("src/AlertDialog/AlertDialog.tsx");
    const popover = read("src/Popover/Popover.tsx");
    const menu = read("src/Menu/Menu.tsx");
    const tooltip = read("src/Tooltip/Tooltip.tsx");
    const bottomSheet = read("src/BottomSheet/BottomSheet.tsx");

    for (const source of [dialog, alertDialog, popover, menu, tooltip, bottomSheet]) {
        assert.match(source, /"data-slot"\?: string/);
        assert.match(source, /data-slot=/);
        assert.match(source, /forwardRef/);
    }
    assert.match(dialog, /DialogPrimitive\.Title/);
    assert.match(dialog, /DialogPrimitive\.Description/);
    assert.match(alertDialog, /AlertDialogPrimitive\.Action/);
    assert.match(alertDialog, /AlertDialogPrimitive\.Cancel/);
    assert.match(menu, /DropdownMenuPrimitive\.CheckboxItem/);
    assert.match(menu, /DropdownMenuPrimitive\.RadioItem/);
    assert.match(tooltip, /TooltipPrimitive\.Provider/);
    assert.match(bottomSheet, /dismissible = true/);
    assert.match(bottomSheet, /onInteractOutside/);
});

test("overlay component tokens are connected to the public theme generator", () => {
    assert.match(componentTokens, /overlay: publishComponentTokens\(overlayTokens\)/);
    assert.match(themeGenerator, /themeTokens\.component\.overlay/);
    assert.match(themeGenerator, /"--md-comp-overlay"/);
    for (const token of ["dialog", "popover", "menu", "tooltip", "bottomSheet", "scrim"]) {
        assert.match(overlayTokens, new RegExp(`${token}: \{`));
    }
});

test("overlay CSS consumes the generated component-token contract", () => {
    for (const token of [
        "--md-comp-overlay-scrim-opacity",
        "--md-comp-overlay-dialog-width",
        "--md-comp-overlay-dialog-padding",
        "--md-comp-overlay-dialog-surface",
        "--md-comp-overlay-dialog-elevation",
        "--md-comp-overlay-popover-min-width",
        "--md-comp-overlay-popover-max-block-size",
        "--md-comp-overlay-popover-surface",
        "--md-comp-overlay-menu-min-width",
        "--md-comp-overlay-tooltip-max-width",
        "--md-comp-overlay-tooltip-content-color",
        "--md-comp-overlay-bottom-sheet-max-width",
        "--md-comp-overlay-bottom-sheet-surface",
    ]) {
        assert.ok(overlayCss.includes(token), `overlay CSS must consume ${token}`);
    }
});

test("popover keeps Radix runtime measurements out of generated theme tokens", () => {
    assert.match(overlayTokens, /maxBlockSize: "28rem"/);
    assert.doesNotMatch(overlayTokens, /--radix-popper-available-height/);
    assert.match(
        overlayCss,
        /max-block-size: min\(var\(--md-comp-overlay-popover-max-block-size, 28rem\), var\(--radix-popper-available-height, 70dvh\)\)/,
    );
});

test("overlay test suite is included in the package test command", () => {
    assert.match(packageJson.scripts["test:tokens"], /overlay-system\.test\.ts/);
});
