import type { ColorRoles } from "./roles";

export function createColorTokens(roles: ColorRoles) {
    return Object.fromEntries(
        Object.entries(roles).map(([name, value]) => [
            name.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`),
            value,
        ])
    ) as Record<string, string>;
}

export function createColorVariables(roles: ColorRoles) {
    return Object.fromEntries(
        Object.entries(createColorTokens(roles)).map(([name, value]) => [
            `--md-sys-color-${name}`, value,
        ])
    ) as Record<string, string>;
}
