/**
 * Marker written by the pre-paint bootstrap when it temporarily applies
 * generated color variables to the document element.
 */
export const bootstrapColorStateAttribute = "data-yakad-bootstrap-color-state";

/** Apply only color variables, preserving previous inline values and priorities. */
export function applyColorVariables(
    style: Pick<CSSStyleDeclaration, "getPropertyValue" | "getPropertyPriority" | "setProperty" | "removeProperty">,
    variables: Record<string, string>,
): () => void {
    const previous = Object.entries(variables).map(([name, value]) => {
        const oldValue = style.getPropertyValue(name);
        const oldPriority = style.getPropertyPriority(name);
        style.setProperty(name, value);
        return { name, value, oldValue, oldPriority };
    });
    return () => {
        for (const { name, value, oldValue, oldPriority } of previous) {
            // Avoid clobbering later writes by the application.
            if (style.getPropertyValue(name) !== value || style.getPropertyPriority(name)) continue;
            if (oldValue) style.setProperty(name, oldValue, oldPriority);
            else style.removeProperty(name);
        }
    };
}

type BootstrapColorRoot = Pick<HTMLElement, "getAttribute" | "removeAttribute" | "style">;

/**
 * Restores inline color values written by ThemeScript.
 *
 * A value is restored only if it still equals the bootstrap value. This keeps
 * application writes made after the bootstrap from being overwritten.
 */
export function restoreBootstrapColorVariables(root: BootstrapColorRoot): void {
    const serialized = root.getAttribute(bootstrapColorStateAttribute);
    if (!serialized) return;

    // Remove ownership first so malformed or stale metadata is never reused.
    root.removeAttribute(bootstrapColorStateAttribute);

    let state: unknown;
    try {
        state = JSON.parse(serialized);
    } catch {
        return;
    }

    if (!Array.isArray(state)) return;

    for (const entry of state) {
        if (!Array.isArray(entry) || entry.length !== 4) continue;

        const [name, appliedValue, previousValue, previousPriority] = entry;

        if (
            typeof name !== "string" ||
            !name.startsWith("--md-sys-color-") ||
            typeof appliedValue !== "string" ||
            typeof previousValue !== "string" ||
            typeof previousPriority !== "string"
        ) continue;

        if (
            root.style.getPropertyValue(name) !== appliedValue ||
            root.style.getPropertyPriority(name) !== ""
        ) continue;

        if (previousValue) root.style.setProperty(name, previousValue, previousPriority);
        else root.style.removeProperty(name);
    }
}
