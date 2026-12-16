import assert from "node:assert/strict";
import test from "node:test";
import { readCookieState, readCookieValue, writeCookieState } from "../src/cookieStore";
import { readStorageState, writeStorageState } from "../src/storageStore";
import { activate, pair } from "./browser";

test("cookie values cross subdomains and storage values stay on the origin that wrote them", () => {
    const { left, right } = pair("app.example.com", "shop.example.com");
    activate(left);
    writeCookieState("session", { theme: "cookie" });
    writeStorageState("session", { theme: "storage" });

    assert.equal(JSON.parse(readCookieValue("session") ?? "").data.theme, "cookie");
    assert.equal(JSON.parse(localStorage.getItem("session") ?? "").data.theme, "storage");
    assert.equal(document.cookie.includes("yakad-storage"), false);
    assert.equal(document.cookie.includes("storage"), false);

    activate(right);
    assert.equal(localStorage.getItem("session"), null);
    assert.equal(readCookieState("session", { theme: "missing" }).data.theme, "cookie");
    assert.equal(readStorageState("session", { theme: "missing" }).data.theme, "missing");
    assert.equal(document.cookie.includes("yakad-storage"), false);
});
