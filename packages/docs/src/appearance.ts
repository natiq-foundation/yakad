import { useCallback, useSyncExternalStore } from "react";
import { sourceColor, type ColorPlatform, type ColorSchemeName } from "@yakad/ui";

export type Direction = "ltr" | "rtl";

export interface Appearance {
    scheme: ColorSchemeName;
    platform: ColorPlatform;
    contrast: number;
    seed: string;
    direction: Direction;
}

/**
 * Appearance is shared by the gallery and the documentation pages, so choosing a color scheme,
 * seed color, contrast, or text direction on one route is still in effect on the other.
 * ThemeProvider only persists the light/dark/system mode, so the rest lives here.
 */
let state: Appearance = {
    scheme: "expressive",
    platform: "phone",
    contrast: 0,
    seed: sourceColor,
    direction: "ltr",
};

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
    listeners.add(listener);
    return () => {
        listeners.delete(listener);
    };
}

function getSnapshot() {
    return state;
}

function update<K extends keyof Appearance>(key: K, value: Appearance[K]) {
    if (state[key] === value) return;
    state = { ...state, [key]: value };
    listeners.forEach((listener) => listener());
}

export function useAppearance() {
    const appearance = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
    const safeSeed = /^#?[0-9a-fA-F]{6}$/.test(appearance.seed) ? appearance.seed : sourceColor;
    const setScheme = useCallback((value: ColorSchemeName) => update("scheme", value), []);
    const setPlatform = useCallback((value: ColorPlatform) => update("platform", value), []);
    const setContrast = useCallback((value: number) => update("contrast", value), []);
    const setSeed = useCallback((value: string) => update("seed", value), []);
    const setDirection = useCallback((value: Direction) => update("direction", value), []);
    return { ...appearance, safeSeed, setScheme, setPlatform, setContrast, setSeed, setDirection };
}
