export function parseTime(value?: string): { hours: number; minutes: number } | undefined {
    if (!value || !/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(value)) return undefined;
    const [hours, minutes] = value.split(":").map(Number);
    return { hours, minutes };
}

export function formatTimeValue(hours: number, minutes: number): string {
    return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}
