"use client";

import { useEffect, useId, useState, type ReactNode } from "react";
import * as PopoverPrimitive from "@radix-ui/react-popover";
import styles from "../FormControls.module.css";
import { parseTime, formatTimeValue } from "./time-utils";

export type TimePickerFormat = "12h" | "24h";
export type TimePickerMode = "dial" | "input";

export interface TimePickerProps {
    id?: string;
    name?: string;
    label?: ReactNode;
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    format?: TimePickerFormat;
    mode?: TimePickerMode;
    locale?: string;
    minuteStep?: number;
    disabled?: boolean;
    required?: boolean;
    error?: boolean | string;
    "aria-invalid"?: boolean | "true" | "false";
    "aria-describedby"?: string;
    "aria-labelledby"?: string;
    supportingText?: ReactNode;
    placeholder?: string;
    hourLabel?: string;
    minuteLabel?: string;
    periodLabel?: string;
    amLabel?: string;
    pmLabel?: string;
    cancelLabel?: string;
    confirmLabel?: string;
    className?: string;
}


const TimePicker = ({
    id,
    name,
    label,
    value,
    defaultValue,
    onValueChange,
    format = "24h",
    mode = "dial",
    locale = "en",
    minuteStep = 1,
    disabled = false,
    required = false,
    error = false,
    "aria-invalid": ariaInvalid,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    supportingText,
    placeholder = "Select time",
    hourLabel = "Hour",
    minuteLabel = "Minute",
    periodLabel = "Period",
    amLabel = "AM",
    pmLabel = "PM",
    cancelLabel = "Cancel",
    confirmLabel = "Done",
    className,
}: TimePickerProps) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const currentValue = value ?? internalValue;
    const initialTime = parseTime(currentValue) ?? { hours: 9, minutes: 0 };
    const [open, setOpen] = useState(false);
    const [view, setView] = useState<"hours" | "minutes">("hours");
    const [hours, setHours] = useState(format === "12h" ? (initialTime.hours % 12 || 12) : initialTime.hours);
    const [minutes, setMinutes] = useState(initialTime.minutes);
    const [period, setPeriod] = useState<"AM" | "PM">(initialTime.hours >= 12 ? "PM" : "AM");
    const invalid = Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
    const errorText = typeof error === "string" ? error : undefined;
    const supportingTextId = `${controlId}-supporting-text`;
    const normalizedMinuteStep = Number.isFinite(minuteStep) ? Math.min(60, Math.max(1, Math.floor(minuteStep))) : 1;

    useEffect(() => {
        const parsed = parseTime(currentValue);
        if (parsed) {
            setHours(format === "12h" ? (parsed.hours % 12 || 12) : parsed.hours);
            setMinutes(parsed.minutes);
            setPeriod(parsed.hours >= 12 ? "PM" : "AM");
        }
    }, [currentValue, format]);

    const displayValue = (() => {
        const parsed = parseTime(currentValue);
        if (!parsed) return undefined;
        return new Intl.DateTimeFormat(locale, {
            hour: "numeric",
            minute: "2-digit",
            hour12: format === "12h",
        }).format(new Date(2000, 0, 1, parsed.hours, parsed.minutes));
    })();

    const openPicker = (nextOpen: boolean) => {
        if (nextOpen) {
            const parsed = parseTime(currentValue) ?? { hours: 9, minutes: 0 };
            setHours(format === "12h" ? (parsed.hours % 12 || 12) : parsed.hours);
            setMinutes(parsed.minutes);
            setPeriod(parsed.hours >= 12 ? "PM" : "AM");
            setView("hours");
        }
        setOpen(nextOpen);
    };

    const dialHours = format === "12h"
        ? Array.from({ length: 12 }, (_, index) => index + 1)
        : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0];
    const dialMinuteStep = normalizedMinuteStep >= 5 && 60 % normalizedMinuteStep === 0
        ? normalizedMinuteStep
        : 5;
    const dialMinutes = Array.from({ length: 60 / dialMinuteStep }, (_, index) => index * dialMinuteStep);
    const activeDialValue = view === "hours" ? hours : minutes;
    const activeDialAngle = view === "hours"
        ? (hours % 12) * 30
        : minutes * 6;

    const selectDialHour = (nextHour: number) => {
        setHours(nextHour);
        setView("minutes");
    };

    const selectDialMinute = (nextMinute: number) => {
        setMinutes(nextMinute);
    };

    const commit = () => {
        let nextHours = Math.min(format === "12h" ? 12 : 23, Math.max(format === "12h" ? 1 : 0, hours));
        if (format === "12h") {
            nextHours = (nextHours % 12) + (period === "PM" ? 12 : 0);
        }
        let nextMinutes = Math.max(0, Math.round(minutes / normalizedMinuteStep) * normalizedMinuteStep);
        if (nextMinutes >= 60) {
            nextHours = (nextHours + 1) % 24;
            nextMinutes = 0;
        }
        const nextValue = formatTimeValue(nextHours, nextMinutes);
        if (value === undefined) {
            setInternalValue(nextValue);
            setHours(format === "12h" ? (nextHours % 12 || 12) : nextHours);
            setMinutes(nextMinutes);
            setPeriod(nextHours >= 12 ? "PM" : "AM");
        }
        onValueChange?.(nextValue);
        setOpen(false);
    };

    return (
        <div className={[styles.timePicker, className].filter(Boolean).join(" ")} data-slot="time-picker">
            {label && <label className={styles.timePickerLabel} htmlFor={controlId}>{label}{required ? " *" : ""}</label>}
            <PopoverPrimitive.Root open={open} onOpenChange={openPicker}>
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
                        data-slot="time-picker-trigger"
                        data-yakad-state=""
                        className={styles.timeTrigger}
                    >
                        <span>{displayValue ?? placeholder}</span>
                        <span aria-hidden="true">◷</span>
                    </button>
                </PopoverPrimitive.Trigger>
                <PopoverPrimitive.Portal>
                    <PopoverPrimitive.Content className={styles.timeContent} sideOffset={6} align="start" role="dialog" aria-label={typeof label === "string" ? label : "Choose time"}>
                        {mode === "dial" ? (
                            <div className={styles.timeDialPicker}>
                                <div className={styles.timeDialHeader}>
                                    <button type="button" data-yakad-state="" className={styles.timeDialValue} data-active={view === "hours" ? "true" : "false"} onClick={() => setView("hours")} aria-label={hourLabel}>
                                        {format === "12h" ? hours : String(hours).padStart(2, "0")}
                                    </button>
                                    <span aria-hidden="true">:</span>
                                    <button type="button" data-yakad-state="" className={styles.timeDialValue} data-active={view === "minutes" ? "true" : "false"} onClick={() => setView("minutes")} aria-label={minuteLabel}>
                                        {String(minutes).padStart(2, "0")}
                                    </button>
                                    {format === "12h" && (
                                        <select aria-label={periodLabel} className={styles.timePeriod} value={period} onChange={(event) => setPeriod(event.currentTarget.value as "AM" | "PM")}>
                                            <option value="AM">{amLabel}</option>
                                            <option value="PM">{pmLabel}</option>
                                        </select>
                                    )}
                                </div>
                                <div className={styles.timeDial} role="group" aria-label={view === "hours" ? hourLabel : minuteLabel}>
                                    <span
                                        className={styles.timeDialHand}
                                        aria-hidden="true"
                                        style={{
                                            transform: `rotate(${180 - activeDialAngle}deg)`,
                                            blockSize: view === "hours" && format === "24h" && (hours === 0 || hours > 12) ? "58px" : "96px",
                                        }}
                                    />
                                    <span className={styles.timeDialCenter} aria-hidden="true" />
                                    {(view === "hours" ? dialHours : dialMinutes).map((dialValue) => {
                                        const angle = view === "hours" ? (dialValue % 12) * 30 : dialValue * 6;
                                        const inner = view === "hours" && format === "24h" && (dialValue === 0 || dialValue > 12);
                                        return (
                                            <button
                                                key={dialValue}
                                                type="button"
                                                data-yakad-state=""
                                                className={styles.timeDialItem}
                                                data-selected={dialValue === activeDialValue ? "true" : "false"}
                                                data-inner={inner ? "true" : "false"}
                                                aria-pressed={dialValue === activeDialValue}
                                                aria-label={view === "hours" ? `${hourLabel} ${dialValue}` : `${minuteLabel} ${String(dialValue).padStart(2, "0")}`}
                                                style={{
                                                    transform: `rotate(${angle}deg) translateY(-${inner ? 58 : 96}px) rotate(${-angle}deg)`,
                                                }}
                                                onClick={() => view === "hours" ? selectDialHour(dialValue) : selectDialMinute(dialValue)}
                                            >
                                                {view === "hours" ? (format === "24h" ? String(dialValue).padStart(2, "0") : dialValue) : String(dialValue).padStart(2, "0")}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className={styles.timeFields}>
                                <div className={styles.timeUnit}>
                                    <label htmlFor={`${controlId}-hour`}>{hourLabel}</label>
                                    <input
                                        id={`${controlId}-hour`}
                                        className={styles.timeInput}
                                        type="number"
                                        inputMode="numeric"
                                        min={format === "12h" ? 1 : 0}
                                        max={format === "12h" ? 12 : 23}
                                        value={hours}
                                        onChange={(event) => setHours(Number(event.currentTarget.value))}
                                    />
                                </div>
                                <span className={styles.timeSeparator} aria-hidden="true">:</span>
                                <div className={styles.timeUnit}>
                                    <label htmlFor={`${controlId}-minute`}>{minuteLabel}</label>
                                    <input
                                        id={`${controlId}-minute`}
                                        className={styles.timeInput}
                                        type="number"
                                        inputMode="numeric"
                                        min={0}
                                        max={59}
                                        step={normalizedMinuteStep}
                                        value={minutes}
                                        onChange={(event) => setMinutes(Number(event.currentTarget.value))}
                                    />
                                </div>
                                {format === "12h" && (
                                    <div className={styles.timeUnit}>
                                        <label htmlFor={`${controlId}-period`}>{periodLabel}</label>
                                        <select id={`${controlId}-period`} className={styles.timePeriod} value={period} onChange={(event) => setPeriod(event.currentTarget.value as "AM" | "PM")}>
                                            <option value="AM">{amLabel}</option>
                                            <option value="PM">{pmLabel}</option>
                                        </select>
                                    </div>
                                )}
                            </div>
                        )}
                        <div className={styles.timeActions}>
                            <button type="button" className={`${styles.timeAction} ${styles.timeActionSecondary}`} onClick={() => setOpen(false)}>{cancelLabel}</button>
                            <button type="button" className={styles.timeAction} onClick={commit}>{confirmLabel}</button>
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

TimePicker.displayName = "TimePicker";

export { TimePicker };
