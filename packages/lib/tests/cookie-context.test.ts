import assert from "node:assert/strict";
import test from "node:test";
import { createElement, useEffect, type Dispatch, type SetStateAction } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { createCookiesContext } from "../src/createCookiesContext";
import { activate, page, pair } from "./browser";

type Theme = { theme: string };
type ThemeApi = { value: Theme; setValue: Dispatch<SetStateAction<Theme>> };
const fallback: Theme = { theme: "light" };

function cookieValue(name: string): string | undefined {
    const row = document.cookie.split("; ").find((part) => part.startsWith(`${name}=`));
    if (!row) return undefined;
    return decodeURIComponent(row.split("=").slice(1).join("="));
}

test("mounting the cookie provider keeps the saved value", async () => {
    const dom = page("app.example.com");
    activate(dom);
    document.cookie = `session=${encodeURIComponent(JSON.stringify({ theme: "dark" }))}; path=/; domain=example.com`;
    const [Provider, useCookie] = createCookiesContext("session", fallback, "/", "example.com");
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useCookie();
        useEffect(() => {
            api.current = { value, setValue };
        });
        return null;
    }

    try {
        const container = dom.window.document.getElementById("root");
        assert.ok(container);
        await act(async () => {
            root = createRoot(container);
            root.render(createElement(Provider, null, createElement(Probe)));
        });
        assert.equal(api.current?.value.theme, "dark");
        assert.equal(JSON.parse(cookieValue("session") ?? "").theme, "dark");
        assert.equal(localStorage.getItem("session"), null);

        await act(async () => {
            api.current?.setValue({ theme: "contrast" });
        });
        assert.equal(JSON.parse(cookieValue("session") ?? "").theme, "contrast");
    } finally {
        act(() => root?.unmount());
        dom.window.close();
    }
});

test("a cookie with a parent domain is readable on another subdomain", async () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    const [Provider, useCookie] = createCookiesContext("session", fallback, "/", "example.com");
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useCookie();
        useEffect(() => {
            api.current = { value, setValue };
        });
        return null;
    }

    const mount = async (dom: typeof left) => {
        activate(dom);
        const container = dom.window.document.getElementById("root");
        assert.ok(container);
        await act(async () => {
            root = createRoot(container);
            root.render(createElement(Provider, null, createElement(Probe)));
        });
    };

    try {
        await mount(left);
        await act(async () => {
            api.current?.setValue({ theme: "dark" });
        });
        act(() => root?.unmount());

        await mount(right);
        assert.equal(api.current?.value.theme, "dark");
        assert.equal(right.window.localStorage.getItem("session"), null);
    } finally {
        act(() => root?.unmount());
        left.window.close();
        right.window.close();
    }
});

test("the cookie hook throws outside its provider", () => {
    const [, useCookie] = createCookiesContext("orphan", fallback);
    const dom = page("app.example.com");
    activate(dom);
    const container = dom.window.document.getElementById("root");
    assert.ok(container);
    const root = createRoot(container);
    assert.throws(() => {
        act(() => {
            root.render(createElement(() => {
                useCookie();
                return null;
            }));
        });
    }, /must be used within a OrphanProvider/);
    act(() => root.unmount());
    dom.window.close();
});
