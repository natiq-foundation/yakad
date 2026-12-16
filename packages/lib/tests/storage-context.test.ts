import assert from "node:assert/strict";
import test from "node:test";
import { createElement, useEffect, type Dispatch, type SetStateAction } from "react";
import { act } from "react";
import { createRoot, hydrateRoot, type Root } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { createLocalStorageContext } from "../src/createLocalStorageContext";
import { validateStoredValue } from "../src/validateStored";
import { activate, page, pair } from "./browser";

type Theme = { theme: string };
type ThemeApi = { value: Theme; setValue: Dispatch<SetStateAction<Theme>> };
const fallback: Theme = { theme: "light" };

test("mounting the storage provider keeps the saved value and does not write a cookie", async () => {
    const dom = page("app.example.com");
    activate(dom);
    localStorage.setItem("preferences", JSON.stringify({ theme: "dark" }));
    const [Provider, useStored] = createLocalStorageContext("preferences", fallback);
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useStored();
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
        assert.equal(JSON.parse(localStorage.getItem("preferences") ?? "").theme, "dark");
        assert.equal(document.cookie, "");

        await act(async () => {
            api.current?.setValue({ theme: "sepia" });
        });
        assert.equal(JSON.parse(localStorage.getItem("preferences") ?? "").theme, "sepia");
        assert.equal(document.cookie, "");
    } finally {
        act(() => root?.unmount());
        dom.window.close();
    }
});

test("storage stays on the origin that wrote it", async () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    const [Provider, useStored] = createLocalStorageContext("preferences", fallback);
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useStored();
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
        assert.equal(api.current?.value.theme, "light");
        assert.equal(right.window.localStorage.getItem("preferences"), null);
        assert.equal(right.window.document.cookie, "");
    } finally {
        act(() => root?.unmount());
        left.window.close();
        right.window.close();
    }
});

test("invalid storage data is rejected and the server render does not overwrite it", async () => {
    const fallbackProfile = { name: "Guest", visits: 0 };
    assert.deepEqual(
        validateStoredValue(JSON.stringify({ name: "Ada", visits: "many" }), fallbackProfile),
        { name: "Ada", visits: 0 },
    );

    const dom = page("app.example.com");
    activate(dom);
    localStorage.setItem("preferences", JSON.stringify({ theme: "dark" }));
    const [Provider, useStored] = createLocalStorageContext("preferences", fallback);

    function View() {
        const [value] = useStored();
        return createElement("p", null, value.theme);
    }

    const html = renderToString(createElement(Provider, null, createElement(View)));
    assert.match(html, />light</);

    const container = dom.window.document.getElementById("root");
    assert.ok(container);
    container.innerHTML = html;
    await act(async () => {
        hydrateRoot(container, createElement(Provider, null, createElement(View)));
    });
    assert.equal(container.textContent, "dark");
    assert.equal(JSON.parse(localStorage.getItem("preferences") ?? "").theme, "dark");
    assert.equal(document.cookie, "");
    dom.window.close();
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
