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
import { readCookieState, subscribeCookie, writeCookieState, type CookieStoreOptions } from "./cookieStore";

export type CookieContextOptions = CookieStoreOptions;

function contextNameFromKey(key: string): string {
    return key.charAt(0).toUpperCase()
        + key.slice(1).replace(/([A-Z])/g, " $1").trim().replace(/ /g, "");
}

function sameJson(left: unknown, right: unknown): boolean {
    return JSON.stringify(left) === JSON.stringify(right);
}

/**
 * Cookie-only state shared with every subdomain through the cookie Domain attribute.
 * This context does not read or write localStorage.
 */
export function createCookiesContext<T extends object>(
    cookieKey: string,
    defaultValue: T,
    path = "/",
    domain?: string,
) {
    const options: CookieContextOptions = { path, domain };
    const contextName = contextNameFromKey(cookieKey);
    type ContextType = [T, Dispatch<SetStateAction<T>>];
    const CookieContext = createContext<ContextType | undefined>(undefined);
    CookieContext.displayName = contextName;

    const Provider = ({ children }: { children: ReactNode }) => {
        const [state, setState] = useState<T>(defaultValue);
        const seenAt = useRef(0);
        const echo = useRef(false);
        const skipNextWrite = useRef(true);

        const pull = () => {
            const snapshot = readCookieState(cookieKey, defaultValue, options);
            setState((previous) => {
                seenAt.current = snapshot.updatedAt;
                if (sameJson(previous, snapshot.data)) return previous;
                echo.current = true;
                return snapshot.data;
            });
        };

        useEffect(() => {
            pull();
            return subscribeCookie(pull);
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
            const written = writeCookieState(cookieKey, state, options, seenAt.current);
            if (!sameJson(written.data, state)) {
                seenAt.current = written.updatedAt;
                echo.current = true;
                setState(written.data);
                return;
            }
            seenAt.current = written.updatedAt;
        }, [state]);

        return (
            <CookieContext.Provider value={[state, setState]}>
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
