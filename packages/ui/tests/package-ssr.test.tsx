import React from "react";
import { strict as assert } from "node:assert";
import { test } from "node:test";
import { renderToStaticMarkup } from "react-dom/server";
import { YakadDocument } from "../src/Document/YakadDocument";

test("YakadDocument renders a complete server document with language and direction", () => {
    const html = renderToStaticMarkup(
        <YakadDocument lang="fa" dir="rtl" themeScript={false}>
            <main>محتوای صفحه</main>
        </YakadDocument>,
    );

    assert.match(html, /^<html lang="fa" dir="rtl"/);
    assert.match(html, /<head><\/head>/);
    assert.match(html, /<body><main>محتوای صفحه<\/main><\/body><\/html>$/);
});

test("YakadDocument renders metadata and safely escapes text", () => {
    const html = renderToStaticMarkup(
        <YakadDocument
            title={'A < B & "C"'}
            description="YAKAD React UI"
            themeScript={false}
        >
            <span>Content</span>
        </YakadDocument>,
    );

    assert.match(html, /<title>A &lt; B &amp; &quot;C&quot;<\/title>/);
    assert.match(html, /<meta name="description" content="YAKAD React UI"\/>/);
});

test("YakadDocument includes the nonce on the server-rendered theme bootstrap", () => {
    const html = renderToStaticMarkup(
        <YakadDocument nonce="test-csp-nonce">
            <span>SSR</span>
        </YakadDocument>,
    );

    assert.match(html, /<script nonce="test-csp-nonce">/);
    assert.match(html, /data-yakad-theme/);
});
