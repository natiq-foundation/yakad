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
