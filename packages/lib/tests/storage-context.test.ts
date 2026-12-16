import assert from "node:assert/strict";
import test from "node:test";
import { createElement, useEffect, type Dispatch, type SetStateAction } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { createLocalStorageContext } from "../src/createLocalStorageContext";
import { readStorageState, writeStorageState } from "../src/storageStore";
import { activate, page, pair } from "./browser";

type Theme = { theme: string };
type ThemeApi = { value: Theme; setValue: Dispatch<SetStateAction<Theme>> };
const fallback: Theme = { theme: "light" };

test("storage context saves and updates localStorage and does not write cookies", () => {
    const { left } = pair("app.example.com", "www.example.com");
    activate(left);
    const first = writeStorageState("prefs", { theme: "dark" });
    assert.equal(first.data.theme, "dark");
    assert.equal(JSON.parse(localStorage.getItem("prefs") ?? "").data.theme, "dark");
    assert.equal(document.cookie, "");

    const second = writeStorageState("prefs", { theme: "sepia" }, first.updatedAt);
    assert.equal(second.data.theme, "sepia");
    assert.equal(readStorageState("prefs", fallback).data.theme, "sepia");
    assert.equal(document.cookie, "");
});

test("storage written on one host is invisible on another host", () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    activate(left);
    writeStorageState("account", { theme: "dark" });
    assert.equal(document.cookie, "");

    activate(right);
    assert.equal(localStorage.getItem("account"), null);
    assert.equal(readStorageState("account", fallback).data.theme, "light");
    assert.equal(document.cookie, "");

    activate(left);
    assert.equal(readStorageState("account", fallback).data.theme, "dark");
});

test("a newer localStorage value is kept instead of an older write", () => {
    const { left } = pair("app.example.com", "www.example.com");
    activate(left);
    const original = writeStorageState("account", { theme: "light" });
    localStorage.setItem("account", JSON.stringify({
        v: 1,
        updatedAt: original.updatedAt + 20,
        data: { theme: "dark" },
    }));
    const kept = writeStorageState("account", { theme: "light" }, original.updatedAt);
    assert.equal(kept.data.theme, "dark");
    assert.equal(readStorageState("account", fallback).data.theme, "dark");
    assert.equal(document.cookie, "");
});

test("broken storage values and legacy objects fall back without throwing", () => {
    const { left } = pair("app.example.com", "www.example.com");
    activate(left);
    localStorage.setItem("account", "{");
    assert.equal(readStorageState("account", fallback).data.theme, "light");

    localStorage.setItem("legacy", JSON.stringify({ theme: "sepia" }));
    const legacy = readStorageState("legacy", { theme: "light", density: "comfortable" });
    assert.equal(legacy.data.theme, "sepia");
    assert.equal(legacy.data.density, "comfortable");
    assert.equal(legacy.updatedAt, 0);
    assert.equal(document.cookie, "");
});

test("StorageContext stays on this origin and updates from another tab", async () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    const [Provider, useStored] = createLocalStorageContext("session", fallback);
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useStored();
        useEffect(() => {
            api.current = { value, setValue };
        });
        return null;
    }

    const mount = (dom: typeof left) => {
        activate(dom);
        const container = dom.window.document.getElementById("root");
        assert.ok(container);
        act(() => {
            root = createRoot(container);
            root.render(createElement(Provider, null, createElement(Probe)));
        });
    };

    try {
        activate(left);
        localStorage.setItem("session", JSON.stringify({ v: 1, updatedAt: 5, data: { theme: "dark" } }));
        mount(left);
        assert.equal(api.current?.value.theme, "dark");
        assert.equal(readStorageState("session", fallback).updatedAt, 5);
        assert.equal(document.cookie, "");

        await act(async () => {
            api.current?.setValue({ theme: "contrast" });
        });
        assert.equal(api.current?.value.theme, "contrast");
        assert.equal(document.cookie, "");
        act(() => root?.unmount());

        mount(right);
        assert.equal(api.current?.value.theme, "light");
        assert.equal(right.window.localStorage.getItem("session"), null);
        assert.equal(right.window.document.cookie, "");
        act(() => root?.unmount());

        mount(left);
        assert.equal(api.current?.value.theme, "contrast");
        localStorage.setItem("session", JSON.stringify({ v: 1, updatedAt: 50, data: { theme: "from-tab" } }));
        act(() => {
            left.window.dispatchEvent(new left.window.StorageEvent("storage", {
                key: "session",
                storageArea: left.window.localStorage,
            }));
        });
        assert.equal(api.current?.value.theme, "from-tab");
        assert.equal(document.cookie, "");
    } finally {
        act(() => root?.unmount());
        left.window.close();
        right.window.close();
    }
});

test("the storage hook throws outside its provider", () => {
    const [, useStored] = createLocalStorageContext("orphan", fallback);
    const dom = page("app.example.com");
    activate(dom);
    const container = dom.window.document.getElementById("root");
    assert.ok(container);
    const root = createRoot(container);
    assert.throws(() => {
        act(() => {
            root.render(createElement(() => {
                useStored();
                return null;
            }));
        });
    }, /must be used within a OrphanProvider/);
    act(() => root.unmount());
    dom.window.close();
});
