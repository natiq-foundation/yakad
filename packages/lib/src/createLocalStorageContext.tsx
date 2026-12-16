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

export function createLocalStorageContext<T extends object>(
    storageKey: string,
    defaultValue: T,
) {
    const contextName =
        storageKey.charAt(0).toUpperCase() +
        storageKey
            .slice(1)
            .replace(/([A-Z])/g, " $1")
            .trim()
            .replace(/ /g, "");

    type ContextType = [T, Dispatch<SetStateAction<T>>];
    const LocalContext = createContext<ContextType | undefined>(undefined);
    LocalContext.displayName = contextName;

    const listeners = new Set<() => void>();
    let cachedRaw = "";
    let cachedValue: T = defaultValue;

    const readRaw = () => {
        try {
            if (typeof localStorage === "undefined") return "";
            return localStorage.getItem(storageKey) ?? "";
        } catch {
            return "";
        }
    };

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
        if (typeof window === "undefined") return () => listeners.delete(onChange);

        const onStorage = (event: StorageEvent) => {
            if (event.key !== storageKey) return;
            try {
                if (event.storageArea && event.storageArea !== localStorage) return;
            } catch {
                return;
            }
            onChange();
        };
        window.addEventListener("storage", onStorage);

        return () => {
            listeners.delete(onChange);
            window.removeEventListener("storage", onStorage);
        };
    };

    const writeState = (action: SetStateAction<T>) => {
        const current = readClient();
        const next = typeof action === "function" ? action(current) : action;
        try {
            const raw = JSON.stringify(next);
            localStorage.setItem(storageKey, raw);
            cachedRaw = raw;
            cachedValue = next;
            notify();
        } catch (error) {
            console.error(`Failed to save ${storageKey} to localStorage`, error);
        }
    };

    const Provider = ({ children }: { children: ReactNode }) => {
        const state = useSyncExternalStore(subscribe, readClient, getServerSnapshot);
        const contextValue = useMemo<ContextType>(() => [state, writeState], [state]);

        return (
            <LocalContext.Provider value={contextValue}>
                {children}
            </LocalContext.Provider>
        );
    };

    const useValue = (): ContextType => {
        const context = useContext(LocalContext);
        if (context === undefined) {
            throw new Error(`use${contextName} must be used within a ${contextName}Provider`);
        }
        return context;
    };

    return [Provider, useValue] as const;
}
