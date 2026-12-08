import type { CSSProperties, HTMLAttributes } from "react";
import styles from "./ProgressIndicator.module.css";

export interface ProgressBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, "color"> {
    value?: number;
    max?: number;
    label: string;
}

export interface LinearProgressProps extends ProgressBaseProps {
    buffer?: number;
}

export interface CircularProgressProps extends ProgressBaseProps {
    size?: "small" | "medium" | "large";
}

export interface WavyProgressProps extends ProgressBaseProps {
    amplitude?: number;
}

function getProgress(value: number | undefined, max: number): number | undefined {
    if (value === undefined) return undefined;
    if (!Number.isFinite(value) || !Number.isFinite(max) || max <= 0) return 0;
    return Math.min(100, Math.max(0, (value / max) * 100));
}

export function LinearProgress({
    value,
    max = 100,
    buffer,
    label,
    className,
    ...props
}: LinearProgressProps) {
    const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
    const progress = getProgress(value, safeMax);
    const bufferProgress = getProgress(buffer, safeMax);
    return (
        <div
            {...props}
            className={[styles.linear, className].filter(Boolean).join(" ")}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={safeMax}
            aria-valuenow={value === undefined ? undefined : Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0}
            data-indeterminate={progress === undefined ? "true" : undefined}
            data-slot="linear-progress"
        >
            <span className={styles.track}>
                {bufferProgress !== undefined ? (
                    <span className={styles.buffer} style={{ inlineSize: `${bufferProgress}%` }} />
                ) : null}
                <span className={styles.indicator} style={progress === undefined ? undefined : { inlineSize: `${progress}%` }} />
            </span>
        </div>
    );
}

export function CircularProgress({
    value,
    max = 100,
    label,
    size = "medium",
    className,
    ...props
}: CircularProgressProps) {
    const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
    const progress = getProgress(value, safeMax);
    const radius = 18;
    const circumference = 2 * Math.PI * radius;
    const offset = progress === undefined ? undefined : circumference * (1 - progress / 100);
    return (
        <div
            {...props}
            className={[styles.circular, className].filter(Boolean).join(" ")}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={safeMax}
            aria-valuenow={value === undefined ? undefined : Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0}
            data-size={size}
            data-indeterminate={progress === undefined ? "true" : undefined}
            data-slot="circular-progress"
        >
            <svg viewBox="0 0 40 40" aria-hidden="true">
                <circle className={styles.circularTrack} cx="20" cy="20" r={radius} />
                <circle
                    className={styles.circularIndicator}
                    cx="20"
                    cy="20"
                    r={radius}
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                />
            </svg>
        </div>
    );
}

export function WavyProgress({
    value,
    max = 100,
    label,
    amplitude = 3,
    className,
    ...props
}: WavyProgressProps) {
    const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
    const progress = getProgress(value, safeMax);
    return (
        <div
            {...props}
            className={[styles.wavy, className].filter(Boolean).join(" ")}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={safeMax}
            aria-valuenow={value === undefined ? undefined : Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0}
            data-indeterminate={progress === undefined ? "true" : undefined}
            data-slot="wavy-progress"
            style={{
                "--yakad-progress": `${progress ?? 100}%`,
                "--yakad-wave-scale": String(Number.isFinite(amplitude) ? Math.min(1, Math.max(0, amplitude / 6)) : 0.5),
            } as CSSProperties & { "--yakad-progress": string; "--yakad-wave-scale": string }}
        >
            <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true">
                <path className={styles.wavyTrack} d="M0 6 Q 12.5 0 25 6 T 50 6 T 75 6 T 100 6" />
                <path className={styles.wavyIndicator} d="M0 6 Q 12.5 0 25 6 T 50 6 T 75 6 T 100 6" />
            </svg>
        </div>
    );
}

export const ProgressIndicator = LinearProgress;
