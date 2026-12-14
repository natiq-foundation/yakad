import {
    forwardRef,
    type ButtonHTMLAttributes,
    type HTMLAttributes,
    type ReactNode,
} from "react";
import { cva } from "class-variance-authority";
import styles from "./List.module.css";

const listVariants = cva(styles.root, {
    variants: {
        density: {
            compact: styles.compact,
            comfortable: styles.comfortable,
            spacious: styles.spacious,
        },
        dividers: {
            true: styles.dividers,
            false: null,
        },
    },
    defaultVariants: {
        density: "comfortable",
        dividers: false,
    },
});

export interface ListProps extends HTMLAttributes<HTMLElement> {
    ordered?: boolean;
    dividers?: boolean;
    density?: "comfortable" | "compact" | "spacious";
    label?: string;
}

export const List = forwardRef<HTMLElement, ListProps>(
    function List({ ordered = false, dividers = false, density = "comfortable", label, className, ...props }, ref) {
        const Element = ordered ? "ol" : "ul";
        return (
            <Element
                {...props}
                ref={ref as never}
                aria-label={label ?? props["aria-label"]}
                className={listVariants({ density, dividers, className })}
                data-slot="list"
            />
        );
    },
);

export interface ListItemProps extends Omit<HTMLAttributes<HTMLLIElement>, "onClick"> {
    headline?: ReactNode;
    supporting?: ReactNode;
    overline?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
    href?: string;
    onClick?: ButtonHTMLAttributes<HTMLButtonElement>["onClick"];
    disabled?: boolean;
    selected?: boolean;
    interactive?: boolean;
}

export const ListItem = forwardRef<HTMLLIElement, ListItemProps>(
    function ListItem(
        {
            headline,
            supporting,
            overline,
            leading,
            trailing,
            href,
            onClick,
            disabled = false,
            selected = false,
            interactive = Boolean(href || onClick),
            className,
            children,
            ...props
        },
        ref,
    ) {
        const content = (
            <>
                {leading ? <span className={styles.leading} data-slot="list-item-leading">{leading}</span> : null}
                <span className={styles.content}>
                    {overline ? <span className={styles.overline}>{overline}</span> : null}
                    {headline ? <span className={styles.headline}>{headline}</span> : null}
                    {supporting ? <span className={styles.supporting}>{supporting}</span> : null}
                    {children ? <span className={styles.body}>{children}</span> : null}
                </span>
                {trailing ? <span className={styles.trailing} data-slot="list-item-trailing">{trailing}</span> : null}
            </>
        );

        return (
            <li
                {...props}
                ref={ref}
                className={[styles.item, className].filter(Boolean).join(" ")}
                data-selected={selected ? "true" : undefined}
                data-disabled={disabled ? "true" : undefined}
                data-interactive={interactive ? "true" : undefined}
                data-slot="list-item"
            >
                {href ? (
                    <a
                        data-yakad-state=""
                        className={styles.interactive}
                        href={href}
                        aria-current={selected ? "page" : undefined}
                        aria-disabled={disabled || undefined}
                        tabIndex={disabled ? -1 : undefined}
                        onClick={(event) => { if (disabled) event.preventDefault(); }}
                    >
                        {content}
                    </a>
                ) : onClick ? (
                    <button data-yakad-state="" className={styles.interactive} type="button" onClick={onClick} disabled={disabled} aria-pressed={selected}>
                        {content}
                    </button>
                ) : (
                    <div className={styles.static}>{content}</div>
                )}
            </li>
        );
    },
);

List.displayName = "List";
ListItem.displayName = "ListItem";
