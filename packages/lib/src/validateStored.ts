function isPlainObject(value: unknown): value is Record<string, unknown> {
    if (typeof value !== "object" || value === null || Array.isArray(value)) return false;
    const prototype = Object.getPrototypeOf(value);
    return prototype === Object.prototype || prototype === null;
}

function sameKind(fallback: unknown, candidate: unknown): boolean {
    if (fallback === null || candidate === null) return fallback === candidate;
    if (Array.isArray(fallback) || Array.isArray(candidate)) {
        return Array.isArray(fallback) && Array.isArray(candidate);
    }
    if (isPlainObject(fallback) || isPlainObject(candidate)) {
        return isPlainObject(fallback) && isPlainObject(candidate);
    }
    return typeof fallback === typeof candidate;
}

function validateValue(fallback: unknown, candidate: unknown): unknown {
    if (!sameKind(fallback, candidate)) return fallback;
    if (isPlainObject(fallback) && isPlainObject(candidate)) {
        return validateRecord(fallback, candidate);
    }
    if (Array.isArray(fallback) && Array.isArray(candidate)) {
        const sample = fallback[0];
        if (sample === undefined) return candidate;
        return candidate.every((item) => sameKind(sample, item)) ? candidate : fallback;
    }
    return candidate;
}

function validateRecord(fallback: Record<string, unknown>, candidate: Record<string, unknown>): Record<string, unknown> {
    const result: Record<string, unknown> = {};
    for (const key of Object.keys(fallback)) {
        result[key] = key in candidate ? validateValue(fallback[key], candidate[key]) : fallback[key];
    }
    return result;
}

/** Keep only stored fields whose runtime shape matches the default. Anything else falls back. */
export function validateStoredValue<T extends object>(raw: string, fallback: T): T {
    try {
        const parsed: unknown = JSON.parse(raw);
        if (!isPlainObject(fallback) || !isPlainObject(parsed)) return fallback;
        return validateRecord(fallback, parsed) as T;
    } catch {
        return fallback;
    }
}
