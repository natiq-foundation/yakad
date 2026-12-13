"use client";

import React, {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import {
    applyDocumentTheme,
    defaultThemeStorageKey,
    isTheme,
    readThemePreference,
    resolveTheme,
    writeThemePreference,
    type Theme,
    type ResolvedTheme,
} from "./preferences";

import { createColorScheme, isBaselineColorTheme, resolveColorOptions, type ColorThemeOptions } from "./color/scheme";
import { getColorRoles } from "./color/roles";
import { createColorVariables } from "./color/tokens";
import {
    applyColorVariables,
    restoreBootstrapColorVariables,
} from "./color/document";

export type { Theme, ResolvedTheme } from "./preferences";

export interface ThemeContextValue {
    theme: Theme;
    /**
     * Active light or dark appearance.
     * System preference is not read during render. Until `ready` is true, a
     * `system` theme (the default) reports `"light"`. Branching markup on
     * `resolvedTheme` before `ready` makes the server HTML and the hydrated
     * tree disagree.
     */
    resolvedTheme: ResolvedTheme;
    /** True after browser preferences have been read. */
    ready: boolean;
    setTheme: (theme: Theme) => void;
}

export interface ThemeProviderProps extends ColorThemeOptions {
    children: ReactNode;
    defaultTheme?: Theme;
    storageKey?: string;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/** Document-level provider. Mount once per application. */
export function ThemeProvider({
    children,
    defaultTheme = "system",
    storageKey = defaultThemeStorageKey,
    seedColor,
    colorScheme,
    contrastLevel,
    platform,
}: ThemeProviderProps) {
    const [preference, setPreference] = useState({
        key: storageKey,
        theme: defaultTheme,
    });
    const [readyKey, setReadyKey] = useState<string | null>(null);
    const [systemTheme, setSystemTheme] = useState<ResolvedTheme>("light");

    const theme = preference.key === storageKey ? preference.theme : defaultTheme;
    const ready = readyKey === storageKey;
    const resolvedTheme = resolveTheme(theme, systemTheme);

    // Controlled color options; preference storage remains mode-only.
    const colorOptions = useMemo(() => resolveColorOptions({ seedColor, colorScheme, contrastLevel, platform }),
        [seedColor, colorScheme, contrastLevel, platform]);
    const customColors = useMemo(() => {
        // Leave the baseline stylesheet (and consumer CSS overrides) untouched.
        if (isBaselineColorTheme(colorOptions)) return null;
        return createColorVariables(getColorRoles(createColorScheme(resolvedTheme === "dark", colorOptions)));
    }, [colorOptions, resolvedTheme]);

    const setTheme = useCallback((nextTheme: Theme) => {
        setPreference({ key: storageKey, theme: nextTheme });
        writeThemePreference(storageKey, nextTheme);
    }, [storageKey]);

    useEffect(() => {
        setPreference({ key: storageKey, theme: readThemePreference(storageKey, defaultTheme) });

        let media: MediaQueryList | undefined;
        try {
            media = window.matchMedia("(prefers-color-scheme: dark)");
        } catch {
            // Some browser environments do not expose matchMedia.
        }
        const updateSystemTheme = () => setSystemTheme(media?.matches ? "dark" : "light");
        updateSystemTheme();
        setReadyKey(storageKey);

        const handleStorage = (event: StorageEvent) => {
            if (event.key !== storageKey && event.key !== null) return;
            try {
                if (event.storageArea !== window.localStorage) return;
            } catch {
                return;
            }
            setPreference({
                key: storageKey,
                theme: isTheme(event.newValue) ? event.newValue : defaultTheme,
            });
        };

        window.addEventListener("storage", handleStorage);
        if (media?.addEventListener) media.addEventListener("change", updateSystemTheme);
        else media?.addListener?.(updateSystemTheme);

        return () => {
            window.removeEventListener("storage", handleStorage);
            if (media?.removeEventListener) media.removeEventListener("change", updateSystemTheme);
            else media?.removeListener?.(updateSystemTheme);
        };
    }, [storageKey, defaultTheme]);

    useEffect(() => {
        // Do not overwrite a pre-paint bootstrap with the server fallback.
        if (ready) applyDocumentTheme(document.documentElement, resolvedTheme);
    }, [ready, resolvedTheme]);

    useEffect(() => {
        if (!ready) return;

        const root = document.documentElement;

        // The pre-paint script owns temporary inline colors until the provider
        // takes over. Restore its snapshot before applying provider-owned values.
        restoreBootstrapColorVariables(root);

        if (!customColors) return;
        return applyColorVariables(root.style, customColors);
    }, [ready, customColors]);

    const value = useMemo(() => ({
        theme, resolvedTheme, ready, setTheme,
    }), [theme, resolvedTheme, ready, setTheme]);

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme(): ThemeContextValue {
    const context = useContext(ThemeContext);
    if (!context) throw new Error("useTheme must be used within a ThemeProvider");
    return context;
}
