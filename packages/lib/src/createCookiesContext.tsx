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

type CookieOptions = {
    domain?: string;
    path?: string;
    maxAgeDays?: number;
    secure?: boolean;
    sameSite?: "Lax" | "Strict" | "None";
};

function getCookie(name: string): string | undefined {
    if (typeof document === "undefined") return undefined;

    const match = document.cookie
        .split("; ")
        .find((row) => row.startsWith(`${name}=`));

    if (!match) return undefined;

    try {
        return decodeURIComponent(
            match.split("=").slice(1).join("=")
        );
    } catch {
        return undefined;
    }
}

function setCookie(
    name: string,
    value: string,
    options: CookieOptions
) {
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

    const Provider = ({ children }: { children: ReactNode }) => {
        const [state, setState] = useState<T>(() => {
            try {
                const stored = getCookie(cookieKey);

                if (stored) {
                    const parsed: unknown = JSON.parse(stored);

                    if (
                        parsed !== null &&
                        typeof parsed === "object" &&
                        !Array.isArray(parsed)
                    ) {
                        return {
                            ...defaultValue,
                            ...parsed,
                        };
                    }
                }
            } catch (error) {
                console.error(
                    `Failed to load ${cookieKey} from cookies`,
                    error
                );
            }

            return defaultValue;
        });

        useEffect(() => {
            try {
                setCookie(cookieKey, JSON.stringify(state), {
                    path,
                    domain,
                });
            } catch (error) {
                console.error(
                    `Failed to save ${cookieKey} to cookies`,
                    error
                );
            }
        }, [state]);

        const contextValue: ContextType = [state, setState];

        return (
            <CookieContext.Provider value={contextValue}>
                {children}
            </CookieContext.Provider>
        );
    };

    const useValue = (): ContextType => {
        const context = useContext(CookieContext);

        if (context === undefined) {
            throw new Error(
                `use${contextName} must be used within a ${contextName}Provider`
            );
        }

        return context;
    };

    return [Provider, useValue] as const;
}
