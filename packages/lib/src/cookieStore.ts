import { resolveSiteDomain } from "./siteHost";

export type CookieStoreOptions = {
    path?: string;
    /** Parent domain, without a leading dot. Empty string keeps the cookie on this host only. */
    domain?: string;
    maxAgeDays?: number;
};

export type CookieSnapshot<T> = {
    data: T;
    updatedAt: number;
};

type CookieEnvelope<T> = {
    v: 1;
    updatedAt: number;
    data: T;
};

function browserDocument(): Document | undefined {
    if (typeof globalThis.document === "undefined") return undefined;
    return globalThis.document;
}

function hostname(): string | undefined {
    if (typeof globalThis.location === "undefined") return undefined;
    return globalThis.location.hostname;
}

function protocol(): string | undefined {
    if (typeof globalThis.location === "undefined") return undefined;
    return globalThis.location.protocol;
}

function sameData(left: unknown, right: unknown): boolean {
    return JSON.stringify(left) === JSON.stringify(right);
}

export function readCookieValue(name: string): string | undefined {
    const documentRef = browserDocument();
    if (!documentRef) return undefined;
    for (const piece of documentRef.cookie.split(";")) {
        const trimmed = piece.trim();
        const separator = trimmed.indexOf("=");
        const rawName = separator === -1 ? trimmed : trimmed.slice(0, separator);
        if (rawName !== name) continue;
        const rawValue = separator === -1 ? "" : trimmed.slice(separator + 1);
        try {
            return decodeURIComponent(rawValue);
        } catch {
            return rawValue;
        }
    }
    return undefined;
}

export function writeCookieValue(name: string, value: string, options?: CookieStoreOptions): void {
    const documentRef = browserDocument();
    if (!documentRef) return;
    const path = options?.path || "/";
    const maxAgeDays = options?.maxAgeDays ?? 365;
    const domain = resolveSiteDomain(options?.domain, hostname());
    const secure = protocol() === "https:";
    const parts = [
        `${name}=${encodeURIComponent(value)}`,
        `path=${path}`,
        `max-age=${Math.round(maxAgeDays * 24 * 60 * 60)}`,
        "SameSite=Lax",
    ];
    if (domain) parts.push(`domain=${domain}`);
    if (secure) parts.push("Secure");
    if (domain) documentRef.cookie = `${name}=; path=${path}; max-age=0${secure ? "; Secure" : ""}`;
    documentRef.cookie = parts.join("; ");
}

function parseCookie<T extends object>(raw: string | undefined): CookieSnapshot<T> | undefined {
    if (!raw) return undefined;
    try {
        const parsed = JSON.parse(raw) as unknown;
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return undefined;
        const record = parsed as Record<string, unknown>;
        if (record.v === 1 && record.data && typeof record.data === "object" && typeof record.updatedAt === "number") {
            return { data: record.data as T, updatedAt: record.updatedAt };
        }
        return { data: parsed as T, updatedAt: 0 };
    } catch {
        return undefined;
    }
}

export function readCookieState<T extends object>(
    key: string,
    fallback: T,
    options?: CookieStoreOptions,
): CookieSnapshot<T> {
    const stored = parseCookie<T>(readCookieValue(key));
    if (!stored) return { data: fallback, updatedAt: 0 };
    const snapshot: CookieSnapshot<T> = {
        data: { ...fallback, ...stored.data },
        updatedAt: stored.updatedAt,
    };
    if (!sameData(stored.data, snapshot.data)) {
        const envelope: CookieEnvelope<T> = { v: 1, updatedAt: snapshot.updatedAt, data: snapshot.data };
        writeCookieValue(key, JSON.stringify(envelope), options);
    }
    return snapshot;
}

export function writeCookieState<T extends object>(
    key: string,
    data: T,
    options?: CookieStoreOptions,
    seenAt = 0,
): CookieSnapshot<T> {
    const current = parseCookie<T>(readCookieValue(key));
    if (current && sameData(current.data, data)) return current;
    if (current && current.updatedAt > seenAt) return current;
    const snapshot = { data, updatedAt: Date.now() };
    const envelope: CookieEnvelope<T> = { v: 1, updatedAt: snapshot.updatedAt, data: snapshot.data };
    writeCookieValue(key, JSON.stringify(envelope), options);
    return snapshot;
}

export function subscribeCookie(onChange: () => void): () => void {
    const view = typeof globalThis.window === "undefined" ? undefined : globalThis.window;
    const documentRef = browserDocument();
    if (!view?.addEventListener || !documentRef) return () => undefined;

    const onVisible = () => {
        if (documentRef.visibilityState === "hidden") return;
        onChange();
    };
    view.addEventListener("focus", onChange);
    documentRef.addEventListener("visibilitychange", onVisible);
    const timer = view.setInterval(() => {
        if (documentRef.visibilityState === "hidden") return;
        onChange();
    }, 1000);

    return () => {
        view.removeEventListener("focus", onChange);
        documentRef.removeEventListener("visibilitychange", onVisible);
        view.clearInterval(timer);
    };
}
