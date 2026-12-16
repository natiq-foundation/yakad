"use client";

import {
    createContext,
    useContext,
    useEffect,
    useRef,
    useState,
    type Dispatch,
    type ReactNode,
    type SetStateAction,
} from "react";
import { readStorageState, subscribeStorage, writeStorageState } from "./storageStore";

function contextNameFromKey(key: string): string {
    return key.charAt(0).toUpperCase()
        + key.slice(1).replace(/([A-Z])/g, " $1").trim().replace(/ /g, "");
}

function sameJson(left: unknown, right: unknown): boolean {
    return JSON.stringify(left) === JSON.stringify(right);
}

/** localStorage state for this origin only. Other subdomains have their own copy. */
export function createLocalStorageContext<T extends object>(
    storageKey: string,
    defaultValue: T,
) {
    const contextName = contextNameFromKey(storageKey);
    type ContextType = [T, Dispatch<SetStateAction<T>>];
    const StorageContext = createContext<ContextType | undefined>(undefined);
    StorageContext.displayName = contextName;

    const Provider = ({ children }: { children: ReactNode }) => {
        const [state, setState] = useState<T>(defaultValue);
        const seenAt = useRef(0);
        const echo = useRef(false);
        const skipNextWrite = useRef(true);

        const pull = () => {
            const snapshot = readStorageState(storageKey, defaultValue);
            setState((previous) => {
                seenAt.current = snapshot.updatedAt;
                if (sameJson(previous, snapshot.data)) return previous;
                echo.current = true;
                return snapshot.data;
            });
        };

        useEffect(() => {
            pull();
            return subscribeStorage(storageKey, pull);
            // The key and default are fixed by the factory call.
            // eslint-disable-next-line react-hooks/exhaustive-deps
        }, []);

        useEffect(() => {
            if (skipNextWrite.current) {
                skipNextWrite.current = false;
                return;
            }
            if (echo.current) {
                echo.current = false;
                return;
            }
            const written = writeStorageState(storageKey, state, seenAt.current);
            if (!sameJson(written.data, state)) {
                seenAt.current = written.updatedAt;
                echo.current = true;
                setState(written.data);
                return;
            }
            seenAt.current = written.updatedAt;
        }, [state]);

        return (
            <StorageContext.Provider value={[state, setState]}>
                {children}
            </StorageContext.Provider>
        );
    };

    const useValue = (): ContextType => {
        const context = useContext(StorageContext);
        if (context === undefined) {
            throw new Error(`use${contextName} must be used within a ${contextName}Provider`);
        }
        return context;
    };

    return [Provider, useValue] as const;
}
