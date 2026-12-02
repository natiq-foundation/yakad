import React from "react";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import { renderToString } from "react-dom/server";
import { ThemeProvider, useTheme } from "../src/Theme/ThemeProvider";

function Probe() {
    const { theme, resolvedTheme, ready } = useTheme();
    return <span>{`${theme}:${resolvedTheme}:${ready}`}</span>;
}

test("server render uses deterministic theme without browser APIs", () => {
    assert.match(renderToString(<ThemeProvider defaultTheme="system"><Probe /></ThemeProvider>), /system:light:false/);
    assert.match(renderToString(<ThemeProvider defaultTheme="dark"><Probe /></ThemeProvider>), /dark:dark:false/);
});

test("custom color options can render on the server without document access", () => {
    assert.match(renderToString(<ThemeProvider defaultTheme="dark" seedColor="#006B5F" colorScheme="vibrant" contrastLevel={0.5}><Probe /></ThemeProvider>), /dark:dark:false/);
});
