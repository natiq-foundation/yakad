import type { CssVariables } from "./css";

/** Internal tokens must resolve even if a CSS fallback is present. */
export function validateTokenReferences(variables: CssVariables): string[] {
    const issues = new Set<string>();
    const visited = new Set<string>();
    const active = new Set<string>();
    const visit = (name: string, path: string[]) => {
        if (active.has(name)) {
            issues.add(`Cyclic token reference: ${[...path, name].join(" -> ")}`);
            return;
        }
        if (visited.has(name)) return;
        active.add(name);
        const value = variables[name];
        if (typeof value === "string") {
            const pattern = /var\(\s*(--[\w-]+)/g;
            let match: RegExpExecArray | null;
            while ((match = pattern.exec(value)) !== null) {
                const ref = match[1];
                if (!Object.prototype.hasOwnProperty.call(variables, ref)) {
                    issues.add(`Missing token: ${name} -> ${ref}`);
                } else {
                    visit(ref, [...path, name]);
                }
            }
        }
        active.delete(name);
        visited.add(name);
    };
    for (const name of Object.keys(variables)) visit(name, []);
    return [...issues];
}
