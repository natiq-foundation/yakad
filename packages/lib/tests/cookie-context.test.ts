import assert from "node:assert/strict";
import test from "node:test";
import { createElement, useEffect, type Dispatch, type SetStateAction } from "react";
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { createCookiesContext } from "../src/createCookiesContext";
import { readCookieState, readCookieValue, writeCookieState } from "../src/cookieStore";
import { sharedSiteDomain } from "../src/siteHost";
import { activate, page, pair } from "./browser";

type Theme = { theme: string };
type ThemeApi = { value: Theme; setValue: Dispatch<SetStateAction<Theme>> };
const fallback: Theme = { theme: "light" };

test("cookie domain covers subdomains of the site only", () => {
    assert.equal(sharedSiteDomain("app.example.com"), "example.com");
    assert.equal(sharedSiteDomain("example.com"), "example.com");
    assert.equal(sharedSiteDomain("a.b.example.co.uk"), "example.co.uk");
    assert.equal(sharedSiteDomain("10.0.0.8"), undefined);
    assert.equal(sharedSiteDomain("app.localhost"), undefined);
});

test("cookie context saves, updates, and does not write localStorage", () => {
    const { left } = pair("app.example.com", "www.example.com");
    activate(left);
    const first = writeCookieState("prefs", { theme: "dark" });
    assert.equal(first.data.theme, "dark");
    assert.equal(JSON.parse(readCookieValue("prefs") ?? "").data.theme, "dark");
    assert.equal(localStorage.getItem("prefs"), null);

    const second = writeCookieState("prefs", { theme: "sepia" }, undefined, first.updatedAt);
    assert.equal(second.data.theme, "sepia");
    assert.equal(readCookieState("prefs", fallback).data.theme, "sepia");
    assert.equal(localStorage.getItem("prefs"), null);
});

test("a cookie saved on one subdomain is readable on another", () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    activate(left);
    writeCookieState("account", { theme: "dark" });
    activate(right);
    assert.equal(readCookieState("account", fallback).data.theme, "dark");
    assert.equal(localStorage.getItem("account"), null);

    const updated = writeCookieState("account", { theme: "contrast" }, undefined, readCookieState("account", fallback).updatedAt);
    activate(left);
    assert.equal(readCookieState("account", fallback).data.theme, "contrast");
    assert.equal(updated.data.theme, "contrast");
});

test("cookies stay inside the registrable domain", () => {
    const { left, right } = pair("app.example.com", "app.example.org");
    activate(left);
    writeCookieState("account", { theme: "dark" });
    activate(right);
    assert.equal(readCookieValue("account"), undefined);
    assert.equal(readCookieState("account", fallback).data.theme, "light");
});

test("multi-part suffixes share only their own site", () => {
    const { left, right } = pair("billing.example.co.uk", "billing.other.co.uk");
    activate(left);
    writeCookieState("account", { theme: "dark" });
    const sibling = page("www.example.co.uk", "https:", left.cookieJar);
    activate(sibling);
    assert.equal(readCookieState("account", fallback).data.theme, "dark");
    activate(right);
    assert.equal(readCookieValue("account"), undefined);
});

test("localhost and IP cookies stay on the host that set them", () => {
    const { left, right } = pair("app.localhost", "api.localhost");
    activate(left);
    writeCookieState("account", { theme: "dark" });
    assert.equal(readCookieState("account", fallback).data.theme, "dark");
    activate(right);
    assert.equal(readCookieValue("account"), undefined);

    const address = page("10.0.0.1");
    const otherAddress = page("10.0.0.2", "https:", address.cookieJar);
    activate(address);
    writeCookieState("account", { theme: "dark" });
    assert.equal(readCookieState("account", fallback).data.theme, "dark");
    activate(otherAddress);
    assert.equal(readCookieValue("account"), undefined);
});

test("http cookies persist across subdomains, and secure cookies stay off http", () => {
    const httpApp = page("app.example.com", "http:");
    const httpShop = page("shop.example.com", "http:", httpApp.cookieJar);
    activate(httpApp);
    writeCookieState("account", { theme: "dark" });
    activate(httpShop);
    assert.equal(readCookieState("account", fallback).data.theme, "dark");

    const httpsApp = page("app.example.com");
    const httpSibling = page("www.example.com", "http:", httpsApp.cookieJar);
    activate(httpsApp);
    writeCookieState("secure-account", { theme: "dark" });
    activate(httpSibling);
    assert.equal(readCookieValue("secure-account"), undefined);
});

test("broken and legacy cookie values do not throw", () => {
    const { left } = pair("app.example.com", "www.example.com");
    activate(left);
    document.cookie = "account=%7B; path=/; domain=example.com; max-age=3600; Secure";
    assert.equal(readCookieState("account", fallback).data.theme, "light");

    document.cookie = `legacy=${encodeURIComponent(JSON.stringify({ theme: "sepia" }))}; path=/; domain=example.com; max-age=3600; Secure`;
    const legacy = readCookieState("legacy", { theme: "light", density: "comfortable" });
    assert.equal(legacy.data.theme, "sepia");
    assert.equal(legacy.data.density, "comfortable");
    assert.equal(legacy.updatedAt, 0);
});

test("CookieContext hydrates, updates, and follows the cookie across subdomains", async () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    const [Provider, useCookie] = createCookiesContext("session", fallback);
    const api: { current: ThemeApi | undefined } = { current: undefined };
    let root: Root | undefined;

    function Probe() {
        const [value, setValue] = useCookie();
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
        document.cookie = `session=${encodeURIComponent(JSON.stringify({ v: 1, updatedAt: 5, data: { theme: "dark" } }))}; path=/; domain=example.com; max-age=3600; Secure`;
        mount(left);
        assert.equal(api.current?.value.theme, "dark");
        assert.equal(readCookieState("session", fallback).updatedAt, 5);
        assert.equal(localStorage.getItem("session"), null);

        await act(async () => {
            api.current?.setValue({ theme: "contrast" });
        });
        assert.equal(api.current?.value.theme, "contrast");
        assert.equal(JSON.parse(readCookieValue("session") ?? "").data.theme, "contrast");
        act(() => root?.unmount());

        mount(right);
        assert.equal(api.current?.value.theme, "contrast");
        assert.equal(right.window.localStorage.getItem("session"), null);

        activate(left);
        writeCookieState("session", { theme: "from-app" }, undefined, readCookieState("session", fallback).updatedAt);
        activate(right);
        act(() => {
            right.window.dispatchEvent(new right.window.Event("focus"));
        });
        assert.equal(api.current?.value.theme, "from-app");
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
