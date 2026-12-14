"use client";

import {
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import styles from "../FormControls.module.css";
import { parseIsoDate, toIsoDate, shiftCalendarMonth } from "./date-utils";

export type DatePickerWeekStart = 0 | 1 | 2 | 3 | 4 | 5 | 6;

export interface DatePickerProps {
    id?: string;
    name?: string;
    label?: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string | undefined) => void;
    min?: string;
    max?: string;
    disabledDates?: (date: Date) => boolean;
    locale?: string;
    dir?: "ltr" | "rtl";
    weekStartsOn?: DatePickerWeekStart;
    placeholder?: string;
    supportingText?: ReactNode;
    error?: boolean | string;
    "aria-invalid"?: boolean | "true" | "false";
    "aria-describedby"?: string;
    "aria-labelledby"?: string;
    disabled?: boolean;
    required?: boolean;
    todayLabel?: string;
    clearLabel?: string;
    previousMonthLabel?: string;
    nextMonthLabel?: string;
    calendarLabel?: string;
    className?: string;
}


const DatePicker = ({
    id,
    name,
    label,
    value,
    defaultValue,
    onValueChange,
    min,
    max,
    disabledDates,
    locale = "en",
    dir,
    weekStartsOn = 0,
    placeholder = "Select date",
    supportingText,
    error = false,
    "aria-invalid": ariaInvalid,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    disabled = false,
    required = false,
    todayLabel = "Today",
    clearLabel = "Clear",
    previousMonthLabel = "Previous month",
    nextMonthLabel = "Next month",
    calendarLabel = "Choose date",
    className,
}: DatePickerProps) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const currentValue = value ?? internalValue;
    const currentDate = parseIsoDate(currentValue);
    const [open, setOpen] = useState(false);
    const calendarRef = useRef<HTMLDivElement>(null);
    const [focusedDate, setFocusedDate] = useState<string | undefined>(currentValue);
    const [visibleMonth, setVisibleMonth] = useState(() => {
        const initial = parseIsoDate(value ?? defaultValue) ?? new Date();
        return new Date(initial.getFullYear(), initial.getMonth(), 1, 12);
    });
    const invalid = Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
    const errorText = typeof error === "string" ? error : undefined;
    const supportingTextId = `${controlId}-supporting-text`;

    useEffect(() => {
        const nextDate = parseIsoDate(currentValue);
        if (nextDate) {
            setVisibleMonth(new Date(nextDate.getFullYear(), nextDate.getMonth(), 1, 12));
            setFocusedDate(currentValue);
        }
    }, [currentValue]);

    const monthTitle = useMemo(
        () => new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" }).format(visibleMonth),
        [locale, visibleMonth],
    );
    const weekdayLabels = useMemo(() => {
        const formatter = new Intl.DateTimeFormat(locale, { weekday: "short", timeZone: "UTC" });
        return Array.from({ length: 7 }, (_, index) => {
            const day = (weekStartsOn + index) % 7;
            return formatter.format(new Date(Date.UTC(2024, 0, 7 + day)));
        });
    }, [locale, weekStartsOn]);
    const calendarCells = useMemo(() => {
        const firstOfMonth = new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), 1, 12);
        const offset = (firstOfMonth.getDay() - weekStartsOn + 7) % 7;
        return Array.from({ length: 42 }, (_, index) => {
            return new Date(visibleMonth.getFullYear(), visibleMonth.getMonth(), index - offset + 1, 12);
        });
    }, [visibleMonth, weekStartsOn]);

    const formatDate = (date: Date) => new Intl.DateTimeFormat(locale, {
        year: "numeric",
        month: "long",
        day: "numeric",
    }).format(date);

    const commitDate = (nextDate?: Date) => {
        const nextValue = nextDate ? toIsoDate(nextDate) : undefined;
        if (value === undefined) setInternalValue(nextValue);
        onValueChange?.(nextValue);
        setOpen(false);
    };

    const isDateDisabled = (date: Date) => {
        const iso = toIsoDate(date);
        return (min !== undefined && iso < min)
            || (max !== undefined && iso > max)
            || Boolean(disabledDates?.(date));
    };

    const today = toIsoDate(new Date());
    const firstFocusableDate = calendarCells.find((date) =>
        date.getMonth() === visibleMonth.getMonth() && !isDateDisabled(date),
    );
    const firstFocusableIso = firstFocusableDate ? toIsoDate(firstFocusableDate) : undefined;
    const selectedIsFocusable = currentDate ? !isDateDisabled(currentDate) : false;
    const todayDate = new Date();

    useEffect(() => {
        if (!open || !focusedDate) return;
        calendarRef.current
            ?.querySelector<HTMLButtonElement>(`[data-date="${focusedDate}"]`)
            ?.focus();
    }, [focusedDate, open, visibleMonth]);

    const handleOpenChange = (nextOpen: boolean) => {
        setOpen(nextOpen);
        if (nextOpen) setFocusedDate(selectedIsFocusable ? currentValue : firstFocusableIso);
    };

    const handleDayKeyDown = (event: KeyboardEvent<HTMLButtonElement>, date: Date) => {
        let nextDate: Date | undefined;
        const day = date.getDate();
        const isRtl = dir === "rtl" || (dir === undefined && event.currentTarget.closest('[dir="rtl"]') !== null);
        if (event.key === "ArrowLeft") nextDate = new Date(date.getFullYear(), date.getMonth(), day + (isRtl ? 1 : -1), 12);
        else if (event.key === "ArrowRight") nextDate = new Date(date.getFullYear(), date.getMonth(), day + (isRtl ? -1 : 1), 12);
        else if (event.key === "ArrowUp") nextDate = new Date(date.getFullYear(), date.getMonth(), day - 7, 12);
        else if (event.key === "ArrowDown") nextDate = new Date(date.getFullYear(), date.getMonth(), day + 7, 12);
        else if (event.key === "Home") nextDate = new Date(date.getFullYear(), date.getMonth(), day - ((date.getDay() - weekStartsOn + 7) % 7), 12);
        else if (event.key === "End") nextDate = new Date(date.getFullYear(), date.getMonth(), day + (6 - (date.getDay() - weekStartsOn + 7) % 7), 12);
        else if (event.key === "PageUp") nextDate = new Date(date.getFullYear(), date.getMonth() - (event.shiftKey ? 12 : 1), day, 12);
        else if (event.key === "PageDown") nextDate = new Date(date.getFullYear(), date.getMonth() + (event.shiftKey ? 12 : 1), day, 12);

        if (!nextDate) return;
        event.preventDefault();
        if (isDateDisabled(nextDate)) {
            const delta = event.key === "ArrowLeft" ? (isRtl ? 1 : -1)
                : event.key === "ArrowRight" ? (isRtl ? -1 : 1)
                    : event.key === "ArrowUp" ? -7
                        : event.key === "ArrowDown" ? 7
                            : 0;
            if (delta !== 0) {
                for (let attempt = 0; attempt < 366 && isDateDisabled(nextDate); attempt += 1) {
                    nextDate = new Date(nextDate.getFullYear(), nextDate.getMonth(), nextDate.getDate() + delta, 12);
                }
            }
            if (isDateDisabled(nextDate)) return;
        }
        const nextIso = toIsoDate(nextDate);
        setFocusedDate(nextIso);
        if (nextDate.getMonth() !== visibleMonth.getMonth() || nextDate.getFullYear() !== visibleMonth.getFullYear()) {
            setVisibleMonth(new Date(nextDate.getFullYear(), nextDate.getMonth(), 1, 12));
        }
    };

    return (
        <div className={[styles.datePicker, className].filter(Boolean).join(" ")} data-slot="date-picker">
            {label && <label className={styles.datePickerLabel} htmlFor={controlId}>{label}{required ? " *" : ""}</label>}
            <PopoverPrimitive.Root open={open} onOpenChange={handleOpenChange}>
                <PopoverPrimitive.Trigger asChild>
                    <button
                        id={controlId}
                        type="button"
                        disabled={disabled}
                        aria-haspopup="dialog"
                        aria-expanded={open}
                        aria-invalid={invalid || undefined}
                        aria-required={required || undefined}
                        aria-describedby={[ariaDescribedBy, (supportingText || errorText) ? supportingTextId : undefined].filter(Boolean).join(" ") || undefined}
                        aria-labelledby={ariaLabelledBy}
                        data-invalid={invalid ? "true" : undefined}
                        data-slot="date-picker-trigger"
                        data-yakad-state=""
                        className={styles.dateTrigger}
                    >
                        <span>{currentDate ? formatDate(currentDate) : placeholder}</span>
                        <span aria-hidden="true">▦</span>
                    </button>
                </PopoverPrimitive.Trigger>
                <PopoverPrimitive.Portal>
                    <PopoverPrimitive.Content
                        className={styles.dateContent}
                        sideOffset={6}
                        align="start"
                        role="dialog"
                        dir={dir}
                        aria-label={calendarLabel}
                    >
                        <div className={styles.dateHeader}>
                            <span className={styles.dateMonth} aria-live="polite">{monthTitle}</span>
                            <span>
                                <button type="button" data-yakad-state="" className={styles.dateNav} aria-label={previousMonthLabel} onClick={() => setVisibleMonth((month) => shiftCalendarMonth(month, -1))}>‹</button>
                                <button type="button" data-yakad-state="" className={styles.dateNav} aria-label={nextMonthLabel} onClick={() => setVisibleMonth((month) => shiftCalendarMonth(month, 1))}>›</button>
                            </span>
                        </div>
                        <div ref={calendarRef} className={styles.dateGrid} role="grid" aria-label={monthTitle}>
                            <div role="row" className={styles.dateGrid}>
                                {weekdayLabels.map((weekday, index) => (
                                    <span key={`${weekday}-${index}`} role="columnheader" className={styles.dateWeekday}>{weekday}</span>
                                ))}
                            </div>
                            {Array.from({ length: 6 }, (_, weekIndex) => (
                                <div role="row" className={styles.dateGrid} key={weekIndex}>
                                    {calendarCells.slice(weekIndex * 7, weekIndex * 7 + 7).map((date) => {
                                        const iso = toIsoDate(date);
                                        const isSelected = iso === currentValue;
                                        const outside = date.getMonth() !== visibleMonth.getMonth();
                                        return (
                                            <div key={iso} role="gridcell" aria-selected={isSelected} className={styles.dateCell}>
                                                <button
                                                    type="button"
                                                    data-yakad-state=""
                                                    className={styles.dateDay}
                                                    data-selected={isSelected ? "true" : "false"}
                                                    data-date={iso}
                                                    data-outside={outside ? "true" : "false"}
                                                    aria-label={formatDate(date)}
                                                    aria-current={iso === today ? "date" : undefined}
                                                    tabIndex={iso === (focusedDate ?? (selectedIsFocusable ? currentValue : firstFocusableIso)) ? 0 : -1}
                                                    disabled={isDateDisabled(date)}
                                                    onFocus={() => setFocusedDate(iso)}
                                                    onKeyDown={(event) => handleDayKeyDown(event, date)}
                                                    onClick={() => commitDate(date)}
                                                >
                                                    {date.getDate()}
                                                </button>
                                            </div>
                                        );
                                    })}
                                </div>
                            ))}
                        </div>
                        <div className={styles.dateFooter}>
                            <button type="button" data-yakad-state="" className={styles.dateTextButton} onClick={() => commitDate(todayDate)} disabled={isDateDisabled(todayDate)}>{todayLabel}</button>
                            <button type="button" data-yakad-state="" className={styles.dateTextButton} onClick={() => commitDate(undefined)} disabled={!currentValue}>{clearLabel}</button>
                        </div>
                    </PopoverPrimitive.Content>
                </PopoverPrimitive.Portal>
            </PopoverPrimitive.Root>
            {name && <input type="hidden" name={name} value={currentValue ?? ""} disabled={disabled} />}
            {(supportingText || errorText) && (
                <span id={supportingTextId} className={[styles.dateSupporting, invalid ? styles.dateError : undefined].filter(Boolean).join(" ")}>
                    {errorText ?? supportingText}
                </span>
            )}
        </div>
    );
};

DatePicker.displayName = "DatePicker";

export { DatePicker };
