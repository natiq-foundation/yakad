import { strict as assert } from "node:assert";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { createThemeVariables } from "../src/Theme/generator";
import {
    getShapeMorphToken,
    resolveShapeMorph,
    shapeMorphTokens,
} from "../src/Theme/shape/morph";
import {
    motionSpringTokens,
    resolveSpringConfig,
    simulateSpring,
} from "../src/Theme/motion/spring";
import { getMotionTokens, motionSchemeTokens } from "../src/Theme/motion/tokens";
import {
    densityTokens,
    getDensityAdjustment,
    resolveDensityScale,
} from "../src/Theme/density/tokens";
import {
    createFontVariationSettings,
    typographyAxisTokens,
} from "../src/Theme/typography/axes";
import { elevationTokens } from "../src/Theme/elevation/tokens";

const variables = createThemeVariables();

test("expressive shape morph presets resolve to generated corner tokens", () => {
    assert.equal(getShapeMorphToken("expressiveControl", "rest"), "full");
    assert.equal(
        resolveShapeMorph("expressiveControl", "pressed"),
        "var(--md-sys-shape-corner-medium)",
    );

    for (const [preset, states] of Object.entries(shapeMorphTokens)) {
        for (const state of Object.keys(states)) {
            const variable = `--yakad-shape-morph-${preset.replace(/[A-Z]/g, letter => `-${letter.toLowerCase()}`)}-${state}`;
            assert.ok(variable in variables, `Missing ${variable}`);
            assert.match(String(variables[variable]), /^var\(--md-sys-shape-corner-/);
        }
    }
});

test("motion schemes expose standard and expressive spring presets", () => {
    assert.deepEqual(Object.keys(motionSchemeTokens), ["standard", "expressive"]);
    assert.equal(getMotionTokens("expressive").default.spatial.stiffness, 380);
    assert.equal(getMotionTokens("standard").default.spatial.stiffness, 700);
    assert.equal(variables["--yakad-motion-scheme-expressive-default-spatial-stiffness"], 380);
    assert.equal(variables["--yakad-motion-scheme-standard-default-spatial-stiffness"], 700);
});

test("spring config resolves the expressive preset and validates overrides", () => {
    const config = resolveSpringConfig("default", "spatial", "expressive");
    assert.equal(config.stiffness, 380);
    assert.equal(config.dampingRatio, 0.8);
    assert.equal(config.mass, motionSpringTokens.mass);
    assert.equal(resolveSpringConfig("fast", "effects", "standard", { mass: 2 }).mass, 2);
    assert.throws(() => resolveSpringConfig("default", "spatial", "expressive", { mass: 0 }), RangeError);
});

test("all standard and expressive spring presets return normalized frames and settle", () => {
    for (const scheme of Object.keys(motionSchemeTokens) as Array<keyof typeof motionSchemeTokens>) {
        for (const speed of ["fast", "default", "slow"] as const) {
            for (const property of ["spatial", "effects"] as const) {
                const frames = simulateSpring(0, 100, resolveSpringConfig(speed, property, scheme));
                assert.ok(frames.length > 2, `${scheme}/${speed}/${property}`);
                assert.equal(frames[0].offset, 0);
                const lastFrame = frames[frames.length - 1];
                assert.equal(lastFrame.offset, 1);
                assert.equal(lastFrame.value, 100);
                assert.ok(frames.every(frame => Number.isFinite(frame.offset) && Number.isFinite(frame.value)));
                assert.ok(frames.every((frame, index) => {
                    const previous = frames[index - 1];
                    return index === 0 || (previous !== undefined && frame.offset >= previous.offset);
                }));
            }
        }
    }
});

test("spring simulation rejects invalid endpoints and frame options", () => {
    const config = resolveSpringConfig();
    assert.throws(() => simulateSpring(Number.NaN, 1, config), TypeError);
    assert.throws(() => simulateSpring(0, 1, config, { frameRate: 0 }), RangeError);
});

test("density presets and numeric scales resolve within the documented range", () => {
    assert.equal(resolveDensityScale(), 0);
    assert.equal(resolveDensityScale("compact"), -1);
    assert.equal(resolveDensityScale("spacious"), 1);
    assert.equal(resolveDensityScale(-3), -3);
    assert.equal(getDensityAdjustment("compact"), "-4px");
    assert.equal(getDensityAdjustment("spacious"), "4px");
    assert.equal(densityTokens.unit, 4);
    assert.throws(() => resolveDensityScale(4), RangeError);
    assert.throws(() => resolveDensityScale(0.5), RangeError);
});

test("density and spring foundation tokens are emitted as CSS variables", () => {
    assert.equal(variables["--yakad-density-presets-compact"], -1);
    assert.equal(variables["--yakad-density-unit"], 4);
    assert.equal(variables["--yakad-motion-spring-mass"], motionSpringTokens.mass);
    assert.equal(variables["--yakad-motion-spring-rest-speed-threshold"], motionSpringTokens.restSpeedThreshold);
});

test("variable font axes build a valid CSS settings list", () => {
    assert.equal(
        createFontVariationSettings({ width: typographyAxisTokens.width.expanded, grade: typographyAxisTokens.grade.emphasized, opticalSize: typographyAxisTokens.opticalSize.title }),
        '"wdth" 110, "GRAD" 25, "opsz" 24',
    );
    assert.equal(createFontVariationSettings(), undefined);
    assert.throws(() => createFontVariationSettings({ width: Number.NaN }), RangeError);
});


test("expressive foundation APIs are exported through the Theme entry point", () => {
    const themeIndex = readFileSync("src/Theme/index.ts", "utf8");
    const packageIndex = readFileSync("src/index.ts", "utf8");
    for (const name of [
        "shapeMorphTokens",
        "resolveShapeMorph",
        "resolveSpringConfig",
        "simulateSpring",
        "motionSchemeTokens",
        "densityTokens",
        "getDensityAdjustment",
        "typographyAxisTokens",
        "createFontVariationSettings",
    ]) {
        assert.ok(themeIndex.includes(name), `Theme index must export ${name}`);
    }
    assert.match(packageIndex, /export \* from "\.\/Theme"/);
});

test("elevation shadows use the semantic Material shadow role", () => {
    for (const token of Object.values(elevationTokens)) {
        if (token.value === 0) continue;
        assert.match(token.shadow, /--md-sys-color-shadow/);
        assert.doesNotMatch(token.shadow, /rgb\(0 0 0/);
    }
});

test("spring samples drive emphasized easing and shape morph", () => {
    assert.match(String(variables["--md-sys-motion-easing-emphasized"]), /^linear\(/);
    assert.notEqual(variables["--md-sys-motion-easing-emphasized"], "cubic-bezier(0.2, 0, 0, 1)");
    assert.match(String(variables["--yakad-motion-spring-spatial-easing"]), /^linear\(/);
    assert.match(String(variables["--yakad-motion-spring-spatial-duration"]), /^\d+ms$/);
    assert.ok(Number.parseInt(String(variables["--yakad-motion-spring-spatial-duration"]), 10) >= 50);

    const card = readFileSync("src/Card/Card.module.css", "utf8");
    const navigation = readFileSync("src/Navigation/NavigationBar.module.css", "utf8");
    const actions = readFileSync("src/ActionControls.module.css", "utf8");
    const button = readFileSync("src/Button/Button.module.css", "utf8");
    for (const token of [
        "--yakad-shape-morph-expressive-container-rest",
        "--yakad-shape-morph-expressive-container-hover",
        "--yakad-shape-morph-expressive-container-expanded",
        "--yakad-shape-morph-expressive-container-selected",
    ]) {
        assert.ok(card.includes(token), token);
    }
    for (const token of [
        "--yakad-shape-morph-expressive-navigation-rest",
        "--yakad-shape-morph-expressive-navigation-hover",
        "--yakad-shape-morph-expressive-navigation-active",
        "--yakad-shape-morph-expressive-navigation-selected",
    ]) {
        assert.ok(navigation.includes(token), token);
    }
    for (const token of [
        "--yakad-shape-morph-expressive-control-rest",
        "--yakad-shape-morph-expressive-control-hover",
        "--yakad-shape-morph-expressive-control-pressed",
        "--yakad-shape-morph-expressive-control-selected",
        "--yakad-shape-morph-expressive-control-disabled",
    ]) {
        assert.ok(actions.includes(token), token);
    }
    assert.match(button, /--yakad-motion-spring-spatial-easing/);
    assert.doesNotMatch(readFileSync("src/FormControls.module.css", "utf8"), /\) ease[,;]/);
});

test("global and typography styles enable optical sizing for variable fonts", () => {
    const baseCss = readFileSync("src/Theme/css/base.css", "utf8");
    const typographyCss = readFileSync("src/Typography/Typography.module.css", "utf8");
    assert.match(baseCss, /font-optical-sizing:\s*auto/);
    assert.match(typographyCss, /font-optical-sizing:\s*auto/);
});
