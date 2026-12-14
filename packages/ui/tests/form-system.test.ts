import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import test from "node:test";
import { parseIsoDate, toIsoDate } from "../src/DatePicker/date-utils";
import { formatTimeValue, parseTime } from "../src/TimePicker/time-utils";
import { formTokens } from "../src/Theme/component/Form/tokens";
import { flattenTokens } from "../src/Theme/utils/css";

const read = (path: string) => readFileSync(path, "utf8");
const packageJson = JSON.parse(read("package.json")) as {
    dependencies: Record<string, string>;
    scripts: Record<string, string>;
};
const serverExports = read("src/index.ts");
const clientExports = read("src/client.ts");
const formCss = read("src/FormControls.module.css");
const componentTokens = read("src/Theme/component/css-tokens.ts");
const themeGenerator = read("src/Theme/generator.ts");

const components = [
    { name: "FormField", file: "src/FormField/FormField.tsx", entry: "src/FormField/index.ts", client: true },
    { name: "Switch", file: "src/Switch/Switch.tsx", entry: "src/Switch/index.ts", client: true },
    { name: "Slider", file: "src/Slider/Slider.tsx", entry: "src/Slider/index.ts", client: true },
    { name: "Chip", file: "src/Chip/Chip.tsx", entry: "src/Chip/index.ts", client: true },
    { name: "Select", file: "src/Select/Select.tsx", entry: "src/Select/index.ts", client: true },
    { name: "SearchBar", file: "src/SearchBar/SearchBar.tsx", entry: "src/SearchBar/index.ts", client: true },
    { name: "Autocomplete", file: "src/Autocomplete/Autocomplete.tsx", entry: "src/Autocomplete/index.ts", client: true },
    { name: "TextArea", file: "src/TextArea/TextArea.tsx", entry: "src/TextArea/index.ts", client: false },
    { name: "DatePicker", file: "src/DatePicker/DatePicker.tsx", entry: "src/DatePicker/index.ts", client: true },
    { name: "TimePicker", file: "src/TimePicker/TimePicker.tsx", entry: "src/TimePicker/index.ts", client: true },
];

test("all Phase 5 form components have public entry points and root exports", () => {
    for (const component of components) {
        const source = read(component.file);
        assert.ok(existsSync(component.entry), `${component.name} must have an entry point`);
        const surface = component.client ? clientExports : serverExports;
        assert.ok(surface.includes(`export * from "./${component.name}";`), `${component.name} must be exported`);
        assert.match(source, /FormControls\.module\.css/, `${component.name} must use YAKAD styles`);
        if (component.client) {
            assert.match(source, /^"use client";/, `${component.name} must declare a client boundary`);
        } else {
            assert.doesNotMatch(source, /^"use client";/, `${component.name} should remain server-compatible`);
        }
    }
});

test("Radix behavior dependencies are declared for Switch, Slider, and Select", () => {
    for (const dependency of [
        "@radix-ui/react-switch",
        "@radix-ui/react-slider",
        "@radix-ui/react-select",
        "@radix-ui/react-popover",
    ]) {
        assert.ok(packageJson.dependencies[dependency], `${dependency} must be a runtime dependency`);
    }
});

test("FormField connects labels, descriptions, messages, and control ARIA attributes", () => {
    const source = read("src/FormField/FormField.tsx");
    assert.match(source, /createContext/);
    assert.match(source, /cloneElement/);
    assert.match(source, /aria-describedby/);
    assert.match(source, /aria-invalid/);
    assert.match(source, /descriptionId/);
    assert.match(source, /messageId/);
    assert.match(source, /aria-labelledby/);
    assert.match(source, /labelId/);
});

test("Slider supports labeled multi-thumb values and native form submission", () => {
    const source = read("src/Slider/Slider.tsx");
    assert.match(source, /aria-required/);
    assert.match(source, /aria-labelledby/);
    assert.match(source, /slider-value-input/);
    assert.match(source, /name=\{name\}/);
});

test("Select exposes composable accessible Radix parts", () => {
    const source = read("src/Select/Select.tsx");
    for (const part of ["Root", "Trigger", "Value", "Portal", "Content", "Viewport", "Item", "ItemText", "ItemIndicator", "Group", "Label", "Separator"]) {
        assert.ok(source.includes(`SelectPrimitive.${part}`), `Select must compose ${part}`);
    }
});

test("Autocomplete supports combobox semantics and keyboard selection", () => {
    const source = read("src/Autocomplete/Autocomplete.tsx");
    for (const contract of ["role=\"combobox\"", "aria-autocomplete=\"list\"", "aria-activedescendant", "ArrowDown", "ArrowUp", "Escape", "role=\"listbox\"", "role=\"option\"", "setCustomValidity"]) {
        assert.ok(source.includes(contract), `Autocomplete must include ${contract}`);
    }
});

test("DatePicker exposes keyboard grid navigation and localized calendar labels", () => {
    const source = read("src/DatePicker/DatePicker.tsx");
    for (const key of ["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End"]) {
        assert.ok(source.includes(key), `DatePicker must support ${key}`);
    }
    assert.match(source, /weekStartsOn/);
    assert.match(source, /isRtl/);
    assert.match(source, /dir=\{dir\}/);
    assert.match(source, /Intl\.DateTimeFormat/);
});

test("DatePicker date utilities parse valid ISO dates and reject invalid calendar dates", () => {
    assert.equal(toIsoDate(new Date(2026, 11, 7, 12)), "2026-12-07");
    assert.equal(parseIsoDate("2026-02-28")?.getDate(), 28);
    assert.equal(parseIsoDate("2026-02-30"), undefined);
    assert.equal(parseIsoDate("07-12-2026"), undefined);
});

test("TimePicker defaults to an accessible dial and retains an input mode", () => {
    const source = read("src/TimePicker/TimePicker.tsx");
    assert.match(source, /mode = "dial"/);
    assert.match(source, /role="group"/);
    assert.match(source, /aria-pressed/);
    assert.match(source, /mode === "dial"/);
    assert.match(source, /mode\?: TimePickerMode/);
    assert.match(source, /dialHours/);
    assert.match(source, /dialMinutes/);
});

test("TimePicker utilities validate 24-hour values and serialize zero-padded time", () => {
    assert.deepEqual(parseTime("09:05"), { hours: 9, minutes: 5 });
    assert.equal(parseTime("24:00"), undefined);
    assert.equal(parseTime("12:60"), undefined);
    assert.equal(formatTimeValue(7, 4), "07:04");
});

test("form component tokens are connected to the public theme generator", () => {
    assert.match(componentTokens, /form: publishComponentTokens\(formTokens\)/);
    assert.match(themeGenerator, /themeTokens\.component\.form/);
    assert.match(themeGenerator, /"--md-comp-form"/);
    for (const group of ["switch", "slider", "chip", "select", "searchBar", "textArea", "datePicker", "timePicker"]) {
        assert.match(read("src/Theme/component/Form/tokens.ts"), new RegExp(`${group}: \\{`));
    }
});

test("every generated form component token is consumed by the form stylesheet", () => {
    const variables = flattenTokens(formTokens, "--md-comp-form");
    for (const token of Object.keys(variables)) {
        assert.ok(formCss.includes(token), `form stylesheet must consume ${token}`);
    }
});

test("form styles use semantic Material roles and respect reduced motion and forced colors", () => {
    for (const token of [
        "--md-sys-color-primary",
        "--md-sys-color-on-surface",
        "--md-sys-color-secondary-container",
        "--md-sys-shape-corner",
        "--md-sys-elevation-level",
        "--md-sys-motion-duration",
    ]) {
        assert.ok(formCss.includes(token), `form styles must reference ${token}`);
    }
    assert.match(formCss, /prefers-reduced-motion/);
    assert.match(formCss, /forced-colors/);
});

test("form system tests are included in the package test command", () => {
    assert.match(packageJson.scripts["test:tokens"], /form-system\.test\.ts/);
});
