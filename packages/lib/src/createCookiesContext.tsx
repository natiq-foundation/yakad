"use client";

import {
    createContext,
    useContext,
    useMemo,
    useSyncExternalStore,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import { validateStoredValue } from "./validateStored";

type CookieOptions = {
    domain?: string;
    path?: string;
    maxAgeDays?: number;
    sameSite?: "Lax" | "Strict" | "None";
};

function getCookie(name: string): string | undefined {
    if (typeof document === "undefined") return undefined;

    const match = document.cookie
        .split(";")
        .map((row) => row.trim())
        .find((row) => row.startsWith(`${name}=`));

    if (!match) return undefined;

    try {
        return decodeURIComponent(match.slice(name.length + 1));
    } catch {
        return undefined;
    }
}

function setCookie(name: string, value: string, options: CookieOptions) {
    if (typeof document === "undefined") return;

    const {
        domain,
        path = "/",
        maxAgeDays = 365,
        sameSite = "Lax",
    } = options;
    const secure = typeof location !== "undefined" && location.protocol === "https:";
    let cookieStr = `${name}=${encodeURIComponent(value)}; path=${path}; max-age=${maxAgeDays * 24 * 60 * 60}; SameSite=${sameSite}`;

    if (domain) cookieStr += `; domain=${domain}`;
    if (secure) cookieStr += "; Secure";

    document.cookie = cookieStr;
}

export function createCookiesContext<T extends object>(
    cookieKey: string,
    defaultValue: T,
    path: string = "/",
    domain?: string,
) {
    const contextName =
        cookieKey.charAt(0).toUpperCase() +
        cookieKey
            .slice(1)
            .replace(/([A-Z])/g, " $1")
            .trim()
            .replace(/ /g, "");

    type ContextType = [T, Dispatch<SetStateAction<T>>];
    const CookieContext = createContext<ContextType | undefined>(undefined);
    CookieContext.displayName = contextName;

    const listeners = new Set<() => void>();
    let cachedRaw = "";
    let cachedValue: T = defaultValue;

    const readRaw = () => getCookie(cookieKey) ?? "";

    const readClient = (): T => {
        const raw = readRaw();
        if (raw === cachedRaw) return cachedValue;
        cachedRaw = raw;
        if (!raw) {
            cachedValue = defaultValue;
            return cachedValue;
        }
        const validated = validateStoredValue(raw, defaultValue);
        cachedValue = JSON.stringify(validated) === JSON.stringify(defaultValue) ? defaultValue : validated;
        return cachedValue;
    };

    const getServerSnapshot = () => defaultValue;

    const notify = () => {
        listeners.forEach((listener) => listener());
    };

    const subscribe = (onChange: () => void) => {
        listeners.add(onChange);
        if (typeof window === "undefined" || typeof document === "undefined") {
            return () => listeners.delete(onChange);
        }

        const onVisible = () => {
            if (document.visibilityState !== "hidden") onChange();
        };
        window.addEventListener("focus", onChange);
        document.addEventListener("visibilitychange", onVisible);
        const timer = window.setInterval(onVisible, 1000);

        return () => {
            listeners.delete(onChange);
            window.removeEventListener("focus", onChange);
            document.removeEventListener("visibilitychange", onVisible);
            window.clearInterval(timer);
        };
    };

    const writeState = (action: SetStateAction<T>) => {
        const current = readClient();
        const next = typeof action === "function" ? action(current) : action;
        try {
            const raw = JSON.stringify(next);
            setCookie(cookieKey, raw, { path, domain });
            cachedRaw = raw;
            cachedValue = next;
            notify();
        } catch (error) {
            console.error(`Failed to save ${cookieKey} to cookies`, error);
        }
    };

    const Provider = ({ children }: { children: ReactNode }) => {
        const state = useSyncExternalStore(subscribe, readClient, getServerSnapshot);
        const contextValue = useMemo<ContextType>(() => [state, writeState], [state]);

        return (
            <CookieContext.Provider value={contextValue}>
                {children}
            </CookieContext.Provider>
        );
    };

    const useValue = (): ContextType => {
        const context = useContext(CookieContext);
        if (context === undefined) {
            throw new Error(`use${contextName} must be used within a ${contextName}Provider`);
        }
        return context;
    };

    return [Provider, useValue] as const;
}
