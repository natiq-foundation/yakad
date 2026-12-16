export type StorageSnapshot<T> = {
    data: T;
    updatedAt: number;
};

type StorageEnvelope<T> = {
    v: 1;
    updatedAt: number;
    data: T;
};

function browserStorage(): Storage | undefined {
    try {
        if (typeof globalThis.localStorage === "undefined") return undefined;
        return globalThis.localStorage;
    } catch {
        return undefined;
    }
}

function sameData(left: unknown, right: unknown): boolean {
    return JSON.stringify(left) === JSON.stringify(right);
}

function parseStored<T extends object>(raw: string | null | undefined): StorageSnapshot<T> | undefined {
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

function readLocal<T extends object>(key: string): StorageSnapshot<T> | undefined {
    try {
        return parseStored<T>(browserStorage()?.getItem(key));
    } catch {
        return undefined;
    }
}

function writeLocal<T extends object>(key: string, snapshot: StorageSnapshot<T>): void {
    const envelope: StorageEnvelope<T> = { v: 1, updatedAt: snapshot.updatedAt, data: snapshot.data };
    try {
        browserStorage()?.setItem(key, JSON.stringify(envelope));
    } catch {
        // Private mode can reject storage writes. The in-memory context value still updates.
    }
}

/** Read this origin's localStorage. Other hosts cannot see this value. */
export function readStorageState<T extends object>(key: string, fallback: T): StorageSnapshot<T> {
    const stored = readLocal<T>(key);
    if (!stored) return { data: fallback, updatedAt: 0 };
    const snapshot: StorageSnapshot<T> = {
        data: { ...fallback, ...stored.data },
        updatedAt: stored.updatedAt,
    };
    if (!sameData(stored.data, snapshot.data)) writeLocal(key, snapshot);
    return snapshot;
}

export function writeStorageState<T extends object>(
    key: string,
    data: T,
    seenAt = 0,
): StorageSnapshot<T> {
    const current = readLocal<T>(key);
    if (current && sameData(current.data, data)) return current;
    if (current && current.updatedAt > seenAt) return current;

    const snapshot = { data, updatedAt: Date.now() };
    writeLocal(key, snapshot);
    return snapshot;
}

/** Other tabs of this origin notify through the storage event. Cookies are not involved. */
export function subscribeStorage(key: string, onChange: () => void): () => void {
    const view = typeof globalThis.window === "undefined" ? undefined : globalThis.window;
    if (!view?.addEventListener) return () => undefined;

    const onStorage = (event: StorageEvent) => {
        if (event.key !== key) return;
        const storage = browserStorage();
        if (event.storageArea && storage && event.storageArea !== storage) return;
        onChange();
    };
    view.addEventListener("storage", onStorage);
    return () => view.removeEventListener("storage", onStorage);
}
