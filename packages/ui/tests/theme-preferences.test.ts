import { strict as assert } from "node:assert";
import { test } from "node:test";
import { runInNewContext } from "node:vm";
import { isTheme, resolveTheme, applyDocumentTheme } from "../src/Theme/preferences";
import { getThemeInitScript } from "../src/Theme/init-script";
import { validateTokenReferences } from "../src/Theme/utils/validate";

function fakeRoot() {
    const attrs: Record<string, string> = {};
    const classes = new Set<string>();
    const style = { colorScheme: "" };
    const root = {
        setAttribute: (key: string, value: string) => { attrs[key] = value; },
        getAttribute: (key: string) => attrs[key] ?? null,
        removeAttribute: (key: string) => { delete attrs[key]; },
        classList: { toggle: (key: string, enabled: boolean) => enabled ? classes.add(key) : classes.delete(key) },
        style,
    };
    return { root, attrs, classes, style };
}

test("theme validation and resolution", () => {
    for (const theme of ["light", "dark", "system"]) assert.equal(isTheme(theme), true);
    for (const theme of [null, "", "DARK", 1]) assert.equal(isTheme(theme), false);
    assert.equal(resolveTheme("light", "dark"), "light");
    assert.equal(resolveTheme("dark", "light"), "dark");
    assert.equal(resolveTheme("system", "dark"), "dark");
    assert.equal(resolveTheme("system", "light"), "light");
});

test("document theme preserves compatibility with dark class", () => {
    const { root, attrs, classes, style } = fakeRoot();
    applyDocumentTheme(root as unknown as HTMLElement, "dark");
    assert.equal(attrs["data-yakad-theme"], "dark");
    assert.equal(classes.has("dark"), true);
    assert.equal(style.colorScheme, "dark");
    applyDocumentTheme(root as unknown as HTMLElement, "light");
    assert.equal(attrs["data-yakad-theme"], "light");
    assert.equal(classes.has("dark"), false);
    assert.equal(style.colorScheme, "light");
});

test("bootstrap matches preference resolution, including storage errors", () => {
    for (const fallback of ["light", "dark", "system"] as const) {
        for (const stored of [null, "light", "dark", "system", "invalid", "blocked"]) {
            for (const dark of [false, true]) {
                const { root, attrs, classes, style } = fakeRoot();
                runInNewContext(getThemeInitScript({ defaultTheme: fallback, storageKey: "custom" }), {
                    document: { documentElement: root },
                    window: {
                        localStorage: { getItem(key: string) {
                            assert.equal(key, "custom");
                            if (stored === "blocked") throw Error("storage disabled");
                            return stored;
                        } },
                        matchMedia: () => ({ matches: dark }),
                    },
                });
                const expected = resolveTheme(isTheme(stored) ? stored : fallback, dark ? "dark" : "light");
                assert.equal(attrs["data-yakad-theme"], expected);
                assert.equal(classes.has("dark"), expected === "dark");
                assert.equal(style.colorScheme, expected);
            }
        }
    }
});

test("bootstrap tolerates unavailable matchMedia and escapes script closing tags", () => {
    const { root, attrs } = fakeRoot();
    const key = "</script><script>bad()</script>";
    const script = getThemeInitScript({ storageKey: key });
    assert.equal(script.includes("</script>"), false);
    let actualKey: string | undefined;
    runInNewContext(script, {
        document: { documentElement: root },
        window: { localStorage: { getItem(value: string) { actualKey = value; return null; } } },
    });
    assert.equal(actualKey, key);
    assert.equal(attrs["data-yakad-theme"], "light");
});

test("token validator detects missing references and cycles", () => {
    assert.deepEqual(validateTokenReferences({ "--a": "var(--b)", "--b": 1 }), []);
    assert.deepEqual(validateTokenReferences({ "--a": "var(--b, 0)" }), ["Missing token: --a -> --b"]);
    assert.deepEqual(validateTokenReferences({ "--a": "var(--b)", "--b": "var(--a)" }), ["Cyclic token reference: --a -> --b -> --a"]);
});
