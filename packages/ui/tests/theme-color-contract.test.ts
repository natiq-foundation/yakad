import { strict as assert } from "node:assert";
import { test } from "node:test";
import { createThemeVariables } from "../src/Theme/generator";
import { darkColorRoles, lightColorRoles } from "../src/Theme/color/roles";
import { createColorVariables } from "../src/Theme/color/tokens";
import { validateTokenReferences } from "../src/Theme/utils/validate";

test("light and dark expose identical color role names and hex colors", () => {
    const light = createColorVariables(lightColorRoles);
    const dark = createColorVariables(darkColorRoles);
    assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
    for (const value of [...Object.values(light), ...Object.values(dark)]) {
        assert.match(value, /^#[0-9a-f]{6}$/i);
    }
});

test("all generated token references resolve for light and dark", () => {
    for (const roles of [lightColorRoles, darkColorRoles]) {
        assert.deepEqual(validateTokenReferences({
            ...createColorVariables(roles), ...createThemeVariables(),
        }), []);
    }
});
