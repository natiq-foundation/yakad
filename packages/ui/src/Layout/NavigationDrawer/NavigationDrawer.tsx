"use client";

import {
    forwardRef,
    useEffect,
    useId,
    useRef,
    type ComponentPropsWithoutRef,
    type ReactNode,
} from "react";
import styles from "./NavigationDrawer.module.css";

export type NavigationDrawerSide = "start" | "end";
export type NavigationDrawerSize = "compact" | "medium" | "expanded";

export interface NavigationDrawerProps extends Omit<
    ComponentPropsWithoutRef<"dialog">,
    "children" | "open" | "onClose" | "title"
> {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    title: ReactNode;
    description?: ReactNode;
    children: ReactNode;
    footer?: ReactNode;
    side?: NavigationDrawerSide;
    size?: NavigationDrawerSize;
    closeLabel?: string;
    closeOnScrimClick?: boolean;
}

/** Expanded-window destinations. Render this in `NavigationSuite`'s `drawer` slot. */
const NavigationDrawer = forwardRef<HTMLDialogElement, NavigationDrawerProps>(
    (
        {
            open,
            onOpenChange,
            title,
            description,
            children,
            footer,
            side = "start",
            size = "medium",
            closeLabel = "Close navigation",
            closeOnScrimClick = true,
            className,
            onClick,
            ...dialogProps
        },
        forwardedRef
    ) => {
        const dialogRef = useRef<HTMLDialogElement>(null);
        const titleId = useId();
        const descriptionId = useId();

        useEffect(() => {
            const dialog = dialogRef.current;
            if (!dialog) return;

            if (open && !dialog.open) {
                dialog.showModal();
            } else if (!open && dialog.open) {
                dialog.close();
            }
        }, [open]);

        const setDialogRef = (node: HTMLDialogElement | null) => {
            dialogRef.current = node;
            if (typeof forwardedRef === "function") {
                forwardedRef(node);
            } else if (forwardedRef) {
                forwardedRef.current = node;
            }
        };

        const handleClose = () => onOpenChange(false);
        const handleClick: ComponentPropsWithoutRef<"dialog">["onClick"] = (event) => {
            onClick?.(event);
            if (
                closeOnScrimClick &&
                event.target === event.currentTarget &&
                dialogRef.current?.open
            ) {
                dialogRef.current.close();
            }
        };

        return (
            <dialog
                {...dialogProps}
                ref={setDialogRef}
                aria-modal="true"
                aria-labelledby={titleId}
                aria-describedby={description ? descriptionId : undefined}
                data-side={side}
                data-size={size}
                className={[styles.dialog, className].filter(Boolean).join(" ")}
                onClose={handleClose}
                onClick={handleClick}
            >
                <section className={styles.panel}>
                    <header className={styles.header}>
                        <div className={styles.heading}>
                            <h2 id={titleId} className={styles.title}>{title}</h2>
                            {description && (
                                <p id={descriptionId} className={styles.description}>
                                    {description}
                                </p>
                            )}
                        </div>
                        <button
                            type="button"
                            className={styles.closeButton}
                            aria-label={closeLabel}
                            onClick={() => dialogRef.current?.close()}
                        >
                            <span aria-hidden="true">×</span>
                        </button>
                    </header>
                    <div className={styles.content}>{children}</div>
                    {footer && <footer className={styles.footer}>{footer}</footer>}
                </section>
            </dialog>
        );
    }
);

NavigationDrawer.displayName = "NavigationDrawer";

export { NavigationDrawer };
