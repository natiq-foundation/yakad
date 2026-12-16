const COMPOUND_PUBLIC_SUFFIXES = new Set([
    "co.uk", "org.uk", "ac.uk", "gov.uk",
    "com.au", "net.au", "org.au", "edu.au",
    "co.nz", "com.br", "com.mx", "co.jp", "ne.jp", "or.jp",
    "com.tr", "com.sg", "com.hk", "com.tw", "com.cn", "co.kr",
    "co.za", "com.ar", "co.in", "com.co", "com.my", "co.id",
    "co.il", "co.ir", "ac.ir",
]);

/** Registrable site host. Undefined for localhost and IP addresses, which cannot share a Domain attribute. */
export function sharedSiteDomain(hostname: string): string | undefined {
    const host = hostname.trim().toLowerCase().replace(/\.$/, "");
    if (!host || host === "localhost" || host.endsWith(".localhost")) return undefined;
    if (host.includes(":") || /^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return undefined;

    const labels = host.split(".").filter(Boolean);
    if (labels.length < 2) return undefined;

    const lastTwo = labels.slice(-2).join(".");
    if (COMPOUND_PUBLIC_SUFFIXES.has(lastTwo)) {
        if (labels.length < 3) return undefined;
        return labels.slice(-3).join(".");
    }
    return lastTwo;
}

export function resolveSiteDomain(explicit: string | undefined, hostname: string | undefined): string | undefined {
    if (explicit === "") return undefined;
    if (explicit) return explicit.replace(/^\./, "").toLowerCase();
    if (!hostname) return undefined;
    return sharedSiteDomain(hostname);
}
