/**
 * Shared control scale for components that size the same way as Button.
 * `normal` and `default` are aliases of `medium` for one major version.
 */
export const controlSizes = ["extraSmall", "small", "medium", "large", "extraLarge"] as const;

export type ControlSize = (typeof controlSizes)[number];

export type ControlSizeAlias = ControlSize | "normal" | "default";

export function resolveControlSize(size: ControlSizeAlias | null | undefined): ControlSize {
    if (size == null || size === "normal" || size === "default") return "medium";
    return size;
}
