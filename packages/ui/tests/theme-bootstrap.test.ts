import assert from "node:assert/strict";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { createColorScheme } from "../src/Theme/color/scheme";
import { getColorRoles } from "../src/Theme/color/roles";
import { createColorVariables } from "../src/Theme/color/tokens";
import { getThemeInitScript } from "../src/Theme/init-script";
import { ThemeScript } from "../src/Theme/ThemeScript";
import { restoreBootstrapColorVariables } from "../src/Theme/color/document";

function createFakeRoot() {
    const attributes = new Map<string, string>();
    const classes = new Set<string>();
    const properties = new Map<string, string>();
    const priorities = new Map<string, string>();

    const root = {
        setAttribute(name: string, value: string) {
            attributes.set(name, value);
        },
        getAttribute(name: string) {
            return attributes.get(name) ?? null;
        },
        removeAttribute(name: string) {
            attributes.delete(name);
        },
        classList: {
            toggle(name: string, enabled: boolean) {
                if (enabled) classes.add(name);
                else classes.delete(name);
            },
        },
        style: {
            colorScheme: "",
            setProperty(name: string, value: string, priority = "") {
                properties.set(name, value);
                priorities.set(name, priority);
            },
            getPropertyValue(name: string) {
                return properties.get(name) ?? "";
            },
            getPropertyPriority(name: string) {
                return priorities.get(name) ?? "";
            },
            removeProperty(name: string) {
                const previous = properties.get(name) ?? "";
                properties.delete(name);
                priorities.delete(name);
                return previous;
            },
        },
    };

    return { root, attributes, classes, properties, priorities };
}

test("bootstrap resolves system theme and applies custom colors", () => {
    const { root, attributes, classes, properties } = createFakeRoot();
    const options = {
        defaultTheme: "system" as const,
        seedColor: "#006B5F",
        colorScheme: "vibrant" as const,
        contrastLevel: 0.5,
    };

    runInNewContext(getThemeInitScript(options), {
        document: { documentElement: root },
        window: {
            localStorage: { getItem: () => "system" },
            matchMedia: () => ({ matches: true }),
        },
    });

    assert.equal(attributes.get("data-yakad-theme"), "dark");
    assert.equal(classes.has("dark"), true);
    assert.equal(root.style.colorScheme, "dark");

    const expected = createColorVariables(
        getColorRoles(createColorScheme(true, options)),
    );

    for (const [name, value] of Object.entries(expected)) {
        assert.equal(properties.get(name), value, `Incorrect color: ${name}`);
    }
});

test("bootstrap leaves default CSS colors untouched without custom options", () => {
    const { root, attributes, properties } = createFakeRoot();

    runInNewContext(getThemeInitScript({ defaultTheme: "dark" }), {
        document: { documentElement: root },
        window: {
            localStorage: { getItem: () => null },
        },
    });

    assert.equal(attributes.get("data-yakad-theme"), "dark");
    assert.equal(root.style.colorScheme, "dark");
    assert.equal(properties.size, 0);
});


test("provider handoff restores bootstrap colors without clobbering later inline writes", () => {
    const { root, attributes, properties, priorities } = createFakeRoot();
    const primary = "--md-sys-color-primary";
    const surface = "--md-sys-color-surface";
    const outline = "--md-sys-color-outline";

    root.style.setProperty(primary, "#112233", "important");

    runInNewContext(getThemeInitScript({
        defaultTheme: "light",
        seedColor: "#006B5F",
        colorScheme: "vibrant",
    }), {
        document: { documentElement: root },
        window: { localStorage: { getItem: () => null } },
    });

    assert.ok(attributes.has("data-yakad-bootstrap-color-state"));
    assert.notEqual(properties.get(primary), "#112233");

    // Simulate an application write after the bootstrap but before provider handoff.
    root.style.setProperty(outline, "#999999");

    restoreBootstrapColorVariables(root as unknown as HTMLElement);

    assert.equal(attributes.has("data-yakad-bootstrap-color-state"), false);
    assert.equal(properties.get(primary), "#112233");
    assert.equal(priorities.get(primary), "important");
    assert.equal(properties.has(surface), false);
    assert.equal(properties.get(outline), "#999999");
});

test("ThemeScript renders SSR markup with nonce and custom colors", () => {
    const html = renderToStaticMarkup(
        React.createElement(ThemeScript, {
            nonce: "yakad-test-nonce",
            defaultTheme: "dark",
            seedColor: "#006B5F",
            colorScheme: "vibrant",
            contrastLevel: 0.5,
        }),
    );

    assert.match(html, /nonce="yakad-test-nonce"/);
    assert.match(html, /data-yakad-theme/);
    assert.match(html, /--md-sys-color-primary/);
});
