import assert from "node:assert/strict";
import test from "node:test";
import { createElement, useEffect, type Dispatch, type SetStateAction } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { createCookiesContext } from "../src/createCookiesContext";
import { createLocalStorageContext } from "../src/createLocalStorageContext";
import { activate, pair } from "./browser";

test("the same key keeps a cookie value and a separate storage value", async () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    const [CookieProvider, useCookie] = createCookiesContext("session", { theme: "light" }, "/", "example.com");
    const [StorageProvider, useStored] = createLocalStorageContext("session", { theme: "light" });
    const seen: { cookie?: string; stored?: string; setStored?: Dispatch<SetStateAction<{ theme: string }>> } = {};
    let root: Root | undefined;

    function Probe() {
        const [cookie] = useCookie();
        const [stored, setStored] = useStored();
        useEffect(() => {
            seen.cookie = cookie.theme;
            seen.stored = stored.theme;
            seen.setStored = setStored;
        }, [cookie, stored, setStored]);
        return null;
    }

    try {
        activate(left);
        document.cookie = `session=${encodeURIComponent(JSON.stringify({ theme: "cookie" }))}; path=/; domain=example.com`;
        const container = left.window.document.getElementById("root");
        assert.ok(container);
        await act(async () => {
            root = createRoot(container);
            root.render(createElement(CookieProvider, null,
                createElement(StorageProvider, null, createElement(Probe))));
        });
        await act(async () => {
            seen.setStored?.({ theme: "storage" });
        });
        assert.equal(seen.cookie, "cookie");
        assert.equal(seen.stored, "storage");
        assert.equal(JSON.parse(localStorage.getItem("session") ?? "").theme, "storage");
        act(() => root?.unmount());

        activate(right);
        const rightContainer = right.window.document.getElementById("root");
        assert.ok(rightContainer);
        await act(async () => {
            root = createRoot(rightContainer);
            root.render(createElement(CookieProvider, null,
                createElement(StorageProvider, null, createElement(Probe))));
        });
        assert.equal(seen.cookie, "cookie");
        assert.equal(JSON.parse(right.window.localStorage.getItem("session") ?? "").theme, "light");
    } finally {
        act(() => root?.unmount());
        left.window.close();
        right.window.close();
    }
});
