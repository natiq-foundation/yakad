export type DataTableComparable = string | number | boolean | Date | null | undefined;

export function compareDataValues(left: DataTableComparable, right: DataTableComparable): number {
    if (left == null && right == null) return 0;
    if (left == null) return -1;
    if (right == null) return 1;
    const a = left instanceof Date ? left.getTime() : left;
    const b = right instanceof Date ? right.getTime() : right;
    if (typeof a === "string" && typeof b === "string") {
        return a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });
    }
    if (typeof a === "boolean" && typeof b === "boolean") return Number(a) - Number(b);
    return Number(a) - Number(b);
}

/** Stable client-side sorting. Return the original order when no accessor is supplied. */
export function sortData<T>(
    data: readonly T[],
    getValue: ((row: T) => DataTableComparable) | undefined,
    direction: "asc" | "desc" | null,
): T[] {
    if (!getValue || !direction) return [...data];
    return data
        .map((row, index) => ({ row, index, value: getValue(row) }))
        .sort((a, b) => {
            const result = compareDataValues(a.value, b.value);
            return (direction === "desc" ? -result : result) || a.index - b.index;
        })
        .map((item) => item.row);
}

/** Returns one page and safely normalizes invalid page inputs. */
export function paginateData<T>(
    data: readonly T[],
    pageIndex: number,
    pageSize: number,
): T[] {
    const safePageSize = Number.isFinite(pageSize) ? Math.max(1, Math.floor(pageSize)) : 10;
    const safePageIndex = Number.isFinite(pageIndex) ? Math.max(0, Math.floor(pageIndex)) : 0;
    return data.slice(safePageIndex * safePageSize, (safePageIndex + 1) * safePageSize);
}

/** Case-insensitive global filtering across the supplied primitive accessors. */
export function filterData<T>(
    data: readonly T[],
    query: string,
    accessors: readonly ((row: T) => string | number | boolean | Date | null | undefined)[],
): T[] {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery || accessors.length === 0) return [...data];
    return data.filter((row) => accessors.some((getValue) => {
        const value = getValue(row);
        return value !== null && value !== undefined
            && String(value).toLowerCase().includes(normalizedQuery);
    }));
}
