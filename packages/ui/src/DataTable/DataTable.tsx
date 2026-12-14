"use client";

import { useMemo, useState, type ReactNode } from "react";
import { cva } from "class-variance-authority";
import { Checkbox } from "../CheckBox/CheckBox";
import {
    Table,
    TableBody,
    TableCaption,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
    type TableSize,
} from "../Table/Table";
import styles from "./DataTable.module.css";
import { filterData, paginateData, sortData } from "./data-utils";
export { filterData, paginateData, sortData } from "./data-utils";

const dataTableVariants = cva(styles.root);

export type DataTableSortDirection = "asc" | "desc";

export interface DataTableSorting {
    id: string;
    direction: DataTableSortDirection;
}

export interface DataTablePagination {
    pageIndex: number;
    pageSize: number;
}

export type DataTableRowSelection = Record<string, boolean>;

export interface DataTableColumn<T> {
    id: string;
    header: ReactNode;
    accessor?: (row: T) => ReactNode;
    cell?: (row: T, rowIndex: number) => ReactNode;
    sortValue?: (row: T) => string | number | boolean | Date | null | undefined;
    filterValue?: (row: T) => string | number | boolean | null | undefined;
    sortable?: boolean;
    align?: "start" | "center" | "end";
    width?: string;
}

export interface DataTableProps<T> {
    data: readonly T[];
    columns: readonly DataTableColumn<T>[];
    getRowId?: (row: T, index: number) => string;
    caption?: ReactNode;
    size?: TableSize;
    stickyHeader?: boolean;
    maxHeight?: string;
    loading?: boolean;
    emptyState?: ReactNode;
    selectable?: boolean;
    rowSelection?: DataTableRowSelection;
    onRowSelectionChange?: (selection: DataTableRowSelection) => void;
    columnVisibility?: Record<string, boolean>;
    onColumnVisibilityChange?: (visibility: Record<string, boolean>) => void;
    enableColumnVisibility?: boolean;
    sorting?: DataTableSorting | null;
    onSortingChange?: (sorting: DataTableSorting | null) => void;
    manualSorting?: boolean;
    filterable?: boolean;
    globalFilter?: string;
    onGlobalFilterChange?: (value: string) => void;
    manualFiltering?: boolean;
    filterPlaceholder?: string;
    pagination?: DataTablePagination;
    onPaginationChange?: (pagination: DataTablePagination) => void;
    manualPagination?: boolean;
    pageCount?: number;
    totalRows?: number;
    pageSizeOptions?: number[];
    label?: string;
}

export function DataTable<T>({
    data,
    columns,
    getRowId,
    caption,
    size = "medium",
    stickyHeader = false,
    maxHeight,
    loading = false,
    emptyState = "No results found.",
    selectable = false,
    rowSelection,
    onRowSelectionChange,
    columnVisibility,
    onColumnVisibilityChange,
    enableColumnVisibility = false,
    sorting,
    onSortingChange,
    manualSorting = false,
    filterable = false,
    globalFilter,
    onGlobalFilterChange,
    manualFiltering = false,
    filterPlaceholder = "Filter rows…",
    pagination,
    onPaginationChange,
    manualPagination = false,
    pageCount,
    totalRows,
    pageSizeOptions = [10, 25, 50],
    label = "Data table",
}: DataTableProps<T>) {
    const normalizedPageSizeOptions = [...new Set(
        pageSizeOptions
            .filter((option) => Number.isFinite(option) && option > 0)
            .map((option) => Math.floor(option)),
    )];
    const availablePageSizeOptions = normalizedPageSizeOptions.length > 0
        ? normalizedPageSizeOptions
        : [10, 25, 50];

    const [internalSorting, setInternalSorting] = useState<DataTableSorting | null>(null);
    const [internalPagination, setInternalPagination] = useState<DataTablePagination>({
        pageIndex: 0,
        pageSize: availablePageSizeOptions[0] ?? 10,
    });
    const [internalSelection, setInternalSelection] = useState<DataTableRowSelection>({});
    const [internalColumnVisibility, setInternalColumnVisibility] = useState<Record<string, boolean>>({});
    const [internalFilter, setInternalFilter] = useState("");

    const currentFilter = globalFilter ?? internalFilter;
    const updateFilter = (next: string) => {
        if (globalFilter === undefined) setInternalFilter(next);
        onGlobalFilterChange?.(next);
        if (pagination) onPaginationChange?.({ ...pagination, pageIndex: 0 });
        else setInternalPagination((current) => ({ ...current, pageIndex: 0 }));
    };

    const currentSorting = sorting !== undefined ? sorting : internalSorting;
    const requestedPagination = pagination ?? internalPagination;
    const currentPagination: DataTablePagination = {
        pageIndex: Number.isFinite(requestedPagination.pageIndex)
            ? Math.max(0, Math.floor(requestedPagination.pageIndex))
            : 0,
        pageSize: Number.isFinite(requestedPagination.pageSize)
            ? Math.max(1, Math.floor(requestedPagination.pageSize))
            : 10,
    };
    const currentSelection = rowSelection ?? internalSelection;
    const currentColumnVisibility = columnVisibility ?? internalColumnVisibility;
    const visibleColumns = columns.filter((column) => currentColumnVisibility[column.id] !== false);
    const identify = getRowId ?? ((_row: T, index: number) => String(index));

    const updateSorting = (next: DataTableSorting | null) => {
        if (sorting === undefined) setInternalSorting(next);
        onSortingChange?.(next);
    };

    const updatePagination = (next: DataTablePagination) => {
        if (!pagination) setInternalPagination(next);
        onPaginationChange?.(next);
    };

    const updateSelection = (next: DataTableRowSelection) => {
        if (!rowSelection) setInternalSelection(next);
        onRowSelectionChange?.(next);
    };

    const updateColumnVisibility = (id: string, visible: boolean) => {
        const next = { ...currentColumnVisibility, [id]: visible };
        if (columnVisibility === undefined) setInternalColumnVisibility(next);
        onColumnVisibilityChange?.(next);
    };

    const filteredData = useMemo(() => {
        if (manualFiltering) return [...data];
        const accessors = columns
            .filter((column) => column.filterValue || column.sortValue || column.accessor)
            .map((column) => column.filterValue ?? column.sortValue ?? ((row: T) => {
                const value = column.accessor?.(row);
                return typeof value === "string" || typeof value === "number" || typeof value === "boolean"
                    ? value
                    : undefined;
            }));
        return filterData(data, currentFilter, accessors);
    }, [data, columns, currentFilter, manualFiltering]);

    const sortedData = useMemo(() => {
        if (manualSorting || !currentSorting) return [...filteredData];
        const column = columns.find((item) => item.id === currentSorting.id);
        return sortData(filteredData, column?.sortValue, currentSorting.direction);
    }, [filteredData, columns, currentSorting, manualSorting]);

    const calculatedPageCount = Math.max(1, pageCount ?? Math.ceil((totalRows ?? filteredData.length) / currentPagination.pageSize));
    const visibleRows = manualPagination
        ? [...sortedData]
        : paginateData(sortedData, currentPagination.pageIndex, currentPagination.pageSize);
    const visibleIds = visibleRows.map((row, index) => identify(row, currentPagination.pageIndex * currentPagination.pageSize + index));
    const selectedCount = visibleIds.filter((id) => currentSelection[id]).length;
    const allVisibleSelected = visibleIds.length > 0 && selectedCount === visibleIds.length;
    const someVisibleSelected = selectedCount > 0 && !allVisibleSelected;

    const toggleAllVisible = (checked: boolean) => {
        const next = { ...currentSelection };
        visibleIds.forEach((id) => {
            if (checked) next[id] = true;
            else delete next[id];
        });
        updateSelection(next);
    };

    const toggleRow = (id: string, checked: boolean) => {
        const next = { ...currentSelection };
        if (checked) next[id] = true;
        else delete next[id];
        updateSelection(next);
    };

    const toggleSort = (column: DataTableColumn<T>) => {
        if (!column.sortable || (!manualSorting && !column.sortValue)) return;
        const next: DataTableSorting | null =
            !currentSorting || currentSorting.id !== column.id
                ? { id: column.id, direction: "asc" }
                : currentSorting.direction === "asc"
                    ? { id: column.id, direction: "desc" }
                    : null;
        updateSorting(next);
    };

    const startRow = (totalRows ?? filteredData.length) === 0
        ? 0
        : currentPagination.pageIndex * currentPagination.pageSize + 1;
    const endRow = manualPagination
        ? startRow + visibleRows.length - 1
        : Math.min((currentPagination.pageIndex + 1) * currentPagination.pageSize, totalRows ?? sortedData.length);

    return (
        <div className={dataTableVariants()} data-slot="data-table" aria-busy={loading || undefined}>
            {enableColumnVisibility ? (
                <details className={styles.columnChooser}>
                    <summary>Columns</summary>
                    <div className={styles.columnOptions}>
                        {columns.map((column) => (
                            <div key={column.id} className={styles.columnOption}>
                                <Checkbox
                                    checked={currentColumnVisibility[column.id] !== false}
                                    onCheckedChange={(checked) => updateColumnVisibility(column.id, checked === true)}
                                    aria-label={`Show ${typeof column.header === "string" ? column.header : column.id} column`}
                                />
                                <span>{typeof column.header === "string" ? column.header : column.id}</span>
                            </div>
                        ))}
                    </div>
                </details>
            ) : null}
            {filterable ? (
                <div className={styles.filterBar}>
                    <label className={styles.filterLabel}>
                        <span>Filter</span>
                        <input
                            className={styles.filterInput}
                            type="search"
                            value={currentFilter}
                            placeholder={filterPlaceholder}
                            onChange={(event) => updateFilter(event.currentTarget.value)}
                        />
                    </label>
                </div>
            ) : null}
            <Table
                size={size}
                stickyHeader={stickyHeader}
                containerMaxHeight={maxHeight}
                containerLabel={label}
            >
                {caption ? <TableCaption>{caption}</TableCaption> : null}
                <TableHeader>
                    <TableRow>
                        {selectable ? (
                            <TableHead className={styles.selectionCell}>
                                <Checkbox
                                    checked={allVisibleSelected ? true : someVisibleSelected ? "indeterminate" : false}
                                    onCheckedChange={(checked) => toggleAllVisible(checked === true)}
                                    aria-label="Select all rows on this page"
                                />
                            </TableHead>
                        ) : null}
                        {visibleColumns.map((column) => {
                            const canSort = Boolean(column.sortable && (manualSorting || column.sortValue));
                            const active = currentSorting?.id === column.id;
                            const ariaSort = active
                                ? currentSorting?.direction === "asc" ? "ascending" : "descending"
                                : "none";
                            return (
                                <TableHead
                                    key={column.id}
                                    aria-sort={canSort ? ariaSort : undefined}
                                    data-align={column.align ?? "start"}
                                    style={column.width ? { width: column.width } : undefined}
                                >
                                    {canSort ? (
                                        <button
                                            className={styles.sortButton}
                                            type="button"
                                            onClick={() => toggleSort(column)}
                                            aria-label={`Sort by ${typeof column.header === "string" ? column.header : column.id}`}
                                        >
                                            {column.header}
                                            <span aria-hidden="true">{active ? currentSorting?.direction === "asc" ? "↑" : "↓" : "↕"}</span>
                                        </button>
                                    ) : column.header}
                                </TableHead>
                            );
                        })}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {loading ? (
                        <TableRow>
                            <TableCell colSpan={visibleColumns.length + (selectable ? 1 : 0)}>
                                <span className={styles.status} role="status">Loading…</span>
                            </TableCell>
                        </TableRow>
                    ) : visibleRows.length === 0 ? (
                        <TableRow>
                            <TableCell colSpan={visibleColumns.length + (selectable ? 1 : 0)}>
                                <span className={styles.status}>{emptyState}</span>
                            </TableCell>
                        </TableRow>
                    ) : visibleRows.map((row, rowIndex) => {
                        const absoluteIndex = currentPagination.pageIndex * currentPagination.pageSize + rowIndex;
                        const id = identify(row, absoluteIndex);
                        return (
                            <TableRow key={id} data-state={currentSelection[id] ? "selected" : undefined} aria-selected={currentSelection[id] || undefined}>
                                {selectable ? (
                                    <TableCell className={styles.selectionCell}>
                                        <Checkbox
                                            checked={Boolean(currentSelection[id])}
                                            onCheckedChange={(checked) => toggleRow(id, checked === true)}
                                            aria-label={`Select row ${id}`}
                                        />
                                    </TableCell>
                                ) : null}
                                {visibleColumns.map((column) => (
                                    <TableCell
                                        key={column.id}
                                        data-align={column.align ?? "start"}
                                    >
                                        {column.cell ? column.cell(row, absoluteIndex) : column.accessor ? column.accessor(row) : null}
                                    </TableCell>
                                ))}
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
            <div className={styles.pagination} data-slot="data-table-pagination">
                <span className={styles.range}>
                    {startRow}–{Math.max(startRow, endRow)} of {totalRows ?? sortedData.length}
                </span>
                <label className={styles.pageSize}>
                    <span>Rows per page</span>
                    <select
                        value={currentPagination.pageSize}
                        onChange={(event) => updatePagination({ pageIndex: 0, pageSize: Number(event.currentTarget.value) })}
                    >
                        {availablePageSizeOptions.map((option) => <option key={option} value={option}>{option}</option>)}
                    </select>
                </label>
                <button
                    className={styles.pageButton}
                    type="button"
                    disabled={currentPagination.pageIndex <= 0}
                    onClick={() => updatePagination({ ...currentPagination, pageIndex: Math.max(0, currentPagination.pageIndex - 1) })}
                    aria-label="Previous page"
                >
                    ‹
                </button>
                <span className={styles.pageNumber}>
                    {currentPagination.pageIndex + 1} / {calculatedPageCount}
                </span>
                <button
                    className={styles.pageButton}
                    type="button"
                    disabled={currentPagination.pageIndex >= calculatedPageCount - 1}
                    onClick={() => updatePagination({ ...currentPagination, pageIndex: Math.min(calculatedPageCount - 1, currentPagination.pageIndex + 1) })}
                    aria-label="Next page"
                >
                    ›
                </button>
            </div>
        </div>
    );
}
