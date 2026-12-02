export type Theme = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const defaultThemeStorageKey = "yakad-theme";
export const themeAttribute = "data-yakad-theme";

export function isTheme(value: unknown): value is Theme {
    return value === "light" || value === "dark" || value === "system";
}

export function resolveTheme(theme: Theme, systemTheme: ResolvedTheme): ResolvedTheme {
    return theme === "system" ? systemTheme : theme;
}

export function readThemePreference(storageKey: string, fallback: Theme): Theme {
    try {
        const value = window.localStorage.getItem(storageKey);
        return isTheme(value) ? value : fallback;
    } catch {
        return fallback;
    }
}

export function writeThemePreference(storageKey: string, theme: Theme): void {
    try {
        window.localStorage.setItem(storageKey, theme);
    } catch {
        // Theme switching must work even when storage is unavailable.
    }
}

export function applyDocumentTheme(root: HTMLElement, theme: ResolvedTheme): void {
    root.setAttribute(themeAttribute, theme);
    root.classList.toggle("dark", theme === "dark"); // Legacy compatibility.
    root.style.colorScheme = theme;
}
