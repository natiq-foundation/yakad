"use client";

import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useState,
    type ReactNode,
} from "react";
import styles from "./Snackbar.module.css";

export type SnackbarVariant = "standard" | "success" | "warning" | "error";

export interface SnackbarAction {
    label: string;
    onAction: () => void;
}

export interface SnackbarOptions {
    message: ReactNode;
    action?: SnackbarAction;
    duration?: number;
    variant?: SnackbarVariant;
}

interface SnackbarEntry extends SnackbarOptions {
    id: string;
}

interface SnackbarContextValue {
    enqueueSnackbar: (options: SnackbarOptions) => string;
    dismissSnackbar: (id: string) => void;
    clearSnackbars: () => void;
}

const SnackbarContext = createContext<SnackbarContextValue | null>(null);
let snackbarSequence = 0;

function SnackbarItem({
    entry,
    onDismiss,
}: {
    entry: SnackbarEntry;
    onDismiss: (id: string) => void;
}) {
    const [paused, setPaused] = useState(false);

    useEffect(() => {
        if (paused || entry.duration === 0) return;
        const timeout = setTimeout(
            () => onDismiss(entry.id),
            Math.max(1000, entry.duration ?? 5000),
        );
        return () => clearTimeout(timeout);
    }, [entry.id, entry.duration, onDismiss, paused]);

    return (
        <div
            className={styles.snackbar}
            data-variant={entry.variant ?? "standard"}
            data-slot="snackbar"
            role={entry.variant === "error" ? "alert" : "status"}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
        >
            <span className={styles.message}>{entry.message}</span>
            {entry.action ? (
                <button
                    className={styles.action}
                    type="button"
                    onClick={() => {
                        entry.action?.onAction();
                        onDismiss(entry.id);
                    }}
                >
                    {entry.action.label}
                </button>
            ) : null}
            <button
                className={styles.dismiss}
                type="button"
                aria-label="Dismiss notification"
                onClick={() => onDismiss(entry.id)}
            >
                <span aria-hidden="true">×</span>
            </button>
        </div>
    );
}

export interface SnackbarProviderProps {
    children: ReactNode;
    maxVisible?: number;
    defaultDuration?: number;
}

export function SnackbarProvider({
    children,
    maxVisible = 3,
    defaultDuration = 5000,
}: SnackbarProviderProps) {
    const [entries, setEntries] = useState<SnackbarEntry[]>([]);

    const dismissSnackbar = useCallback((id: string) => {
        setEntries((current) => current.filter((entry) => entry.id !== id));
    }, []);

    const enqueueSnackbar = useCallback((options: SnackbarOptions) => {
        const id = `yakad-snackbar-${++snackbarSequence}`;
        setEntries((current) => [
            ...current,
            {
                ...options,
                duration: options.duration ?? defaultDuration,
                id,
            },
        ]);
        return id;
    }, [defaultDuration]);

    const clearSnackbars = useCallback(() => setEntries([]), []);

    const context = useMemo(
        () => ({ enqueueSnackbar, dismissSnackbar, clearSnackbars }),
        [enqueueSnackbar, dismissSnackbar, clearSnackbars],
    );

    return (
        <SnackbarContext.Provider value={context}>
            {children}
            <div className={styles.viewport} data-slot="snackbar-viewport" role="region" aria-label="Notifications">
                {entries.slice(0, Math.max(1, maxVisible)).map((entry) => (
                    <SnackbarItem key={entry.id} entry={entry} onDismiss={dismissSnackbar} />
                ))}
            </div>
        </SnackbarContext.Provider>
    );
}

export function useSnackbar(): SnackbarContextValue {
    const context = useContext(SnackbarContext);
    if (!context) {
        throw new Error("useSnackbar must be used within <SnackbarProvider>");
    }
    return context;
}

export interface SnackbarProps extends Omit<SnackbarOptions, "duration"> {
    onDismiss?: () => void;
}

export function Snackbar({
    message,
    action,
    variant = "standard",
    onDismiss,
}: SnackbarProps) {
    return (
        <div className={styles.snackbar} data-variant={variant} data-slot="snackbar" role={variant === "error" ? "alert" : "status"}>
            <span className={styles.message}>{message}</span>
            {action ? (
                <button className={styles.action} type="button" onClick={action.onAction}>
                    {action.label}
                </button>
            ) : null}
            {onDismiss ? (
                <button className={styles.dismiss} type="button" aria-label="Dismiss notification" onClick={onDismiss}>
                    <span aria-hidden="true">×</span>
                </button>
            ) : null}
        </div>
    );
}
