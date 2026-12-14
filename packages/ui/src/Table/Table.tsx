import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Table.module.css";

const tableVariants = cva(styles.root, {
    variants: {
        size: {
            small: styles.small,
            medium: styles.medium,
            large: styles.large,
        },
    },
    defaultVariants: {
        size: "medium",
    },
});

export type TableSize = "small" | "medium" | "large";

export type TableProps = Omit<
    React.ComponentPropsWithoutRef<"table">,
    "size"
> &
    VariantProps<typeof tableVariants> & {
        /** Class applied to the horizontal-overflow container, not the table element. */
        containerClassName?: string;
        /** Adds a sticky header for long, vertically scrolling table regions. */
        stickyHeader?: boolean;
        /** Maximum height of the scroll container; enables vertical scrolling. */
        containerMaxHeight?: React.CSSProperties["maxHeight"];
        /** Accessible name for the scrollable table region. */
        containerLabel?: string;
    };

/** @deprecated Use `DataTable` for tabular data. These parts stay exported until the next major release. */
const Table = React.forwardRef<HTMLTableElement, TableProps>(
    function Table(
        {
            className,
            containerClassName,
            size = "medium",
            stickyHeader = false,
            containerMaxHeight,
            containerLabel,
            ...props
        },
        ref,
    ) {
        return (
            <div
                className={[styles.container, containerClassName].filter(Boolean).join(" ")}
                data-slot="table-container"
                data-scrollable={containerMaxHeight !== undefined ? "true" : undefined}
                style={containerMaxHeight !== undefined ? { maxHeight: containerMaxHeight } : undefined}
                role={containerLabel ? "region" : undefined}
                aria-label={containerLabel}
                tabIndex={containerLabel ? 0 : undefined}
            >
                <table
                    {...props}
                    ref={ref}
                    data-slot="table"
                    data-sticky-header={stickyHeader ? "true" : undefined}
                    className={tableVariants({ size, className })}
                />
            </div>
        );
    },
);

Table.displayName = "Table";

export type TableHeaderProps = React.ComponentPropsWithoutRef<"thead">;
const TableHeader = React.forwardRef<HTMLTableSectionElement, TableHeaderProps>(
    function TableHeader({ className, ...props }, ref) {
        return (
            <thead
                {...props}
                ref={ref}
                data-slot="table-header"
                className={[styles.header, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableHeader.displayName = "TableHeader";

export type TableBodyProps = React.ComponentPropsWithoutRef<"tbody">;
const TableBody = React.forwardRef<HTMLTableSectionElement, TableBodyProps>(
    function TableBody({ className, ...props }, ref) {
        return (
            <tbody
                {...props}
                ref={ref}
                data-slot="table-body"
                className={[styles.body, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableBody.displayName = "TableBody";

export type TableFooterProps = React.ComponentPropsWithoutRef<"tfoot">;
const TableFooter = React.forwardRef<HTMLTableSectionElement, TableFooterProps>(
    function TableFooter({ className, ...props }, ref) {
        return (
            <tfoot
                {...props}
                ref={ref}
                data-slot="table-footer"
                className={[styles.footer, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableFooter.displayName = "TableFooter";

export type TableRowProps = React.ComponentPropsWithoutRef<"tr">;
const TableRow = React.forwardRef<HTMLTableRowElement, TableRowProps>(
    function TableRow({ className, ...props }, ref) {
        return (
            <tr
                {...props}
                ref={ref}
                data-slot="table-row"
                className={[styles.row, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableRow.displayName = "TableRow";

export type TableHeadProps = React.ComponentPropsWithoutRef<"th">;
const TableHead = React.forwardRef<HTMLTableCellElement, TableHeadProps>(
    function TableHead({ className, scope = "col", ...props }, ref) {
        return (
            <th
                {...props}
                ref={ref}
                scope={scope}
                data-slot="table-head"
                className={[styles.head, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableHead.displayName = "TableHead";

export type TableCellProps = React.ComponentPropsWithoutRef<"td">;
const TableCell = React.forwardRef<HTMLTableCellElement, TableCellProps>(
    function TableCell({ className, ...props }, ref) {
        return (
            <td
                {...props}
                ref={ref}
                data-slot="table-cell"
                className={[styles.cell, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableCell.displayName = "TableCell";

export type TableCaptionProps = React.ComponentPropsWithoutRef<"caption">;
const TableCaption = React.forwardRef<HTMLTableCaptionElement, TableCaptionProps>(
    function TableCaption({ className, ...props }, ref) {
        return (
            <caption
                {...props}
                ref={ref}
                data-slot="table-caption"
                className={[styles.caption, className].filter(Boolean).join(" ")}
            />
        );
    },
);
TableCaption.displayName = "TableCaption";

export {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
    tableVariants,
};
