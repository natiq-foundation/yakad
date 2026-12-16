"use client";

import {
    createContext,
    useContext,
    useEffect,
    useState,
    type ReactNode,
    type Dispatch,
    type SetStateAction,
} from "react";

export function createLocalStorageContext<T extends object>(
    storageKey: string,
    defaultValue: T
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

    const Provider = ({ children }: { children: ReactNode }) => {
        const [state, setState] = useState<T>(() => {
            try {
                const stored = localStorage.getItem(storageKey);

                if (stored) {
                    const parsed = JSON.parse(stored) as Partial<T>;

                    return {
                        ...defaultValue,
                        ...parsed,
                    };
                }
            } catch (error) {
                console.error(
                    `Failed to load ${storageKey} from localStorage`,
                    error
                );
            }

            return defaultValue;
        });

        useEffect(() => {
            try {
                localStorage.setItem(
                    storageKey,
                    JSON.stringify(state)
                );
            } catch (error) {
                console.error(
                    `Failed to save ${storageKey} to localStorage`,
                    error
                );
            }
        }, [state]);

        const contextValue: ContextType = [state, setState];

        return (
            <LocalContext.Provider value={contextValue}>
                {children}
            </LocalContext.Provider>
        );
    };

    const useValue = (): ContextType => {
        const context = useContext(LocalContext);

        if (context === undefined) {
            throw new Error(
                `use${contextName} must be used within a ${contextName}Provider`
            );
        }

        return context;
    };

    return [Provider, useValue] as const;
}
