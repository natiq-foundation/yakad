/** Shared helpers for the YAKAD overlay family. */
export type OverlayDataSlotProps = {
    /** Stable identifier for automated tests and component inspection. */
    "data-slot"?: string;
};

export function cx(...values: Array<string | false | null | undefined>): string {
    return values.filter(Boolean).join(" ");
}
