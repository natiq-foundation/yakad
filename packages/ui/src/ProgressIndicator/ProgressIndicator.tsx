import type { CSSProperties, HTMLAttributes } from "react";
import { cva } from "class-variance-authority";
import type { ControlSize } from "../variants/scale";
import styles from "./ProgressIndicator.module.css";

const circularProgressVariants = cva(styles.circular, {
    variants: {
        size: {
            extraSmall: styles.extraSmall,
            small: styles.small,
            medium: null,
            large: styles.large,
            extraLarge: styles.extraLarge,
        },
    },
    defaultVariants: {
        size: "medium",
    },
});

export interface ProgressBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, "color"> {
    value?: number;
    max?: number;
    label: string;
}

export interface LinearProgressProps extends ProgressBaseProps {
    buffer?: number;
}

export interface CircularProgressProps extends ProgressBaseProps {
    size?: ControlSize;
}

export interface WavyProgressProps extends ProgressBaseProps {
    amplitude?: number;
}

const WAVE_STEP = 25;
const WAVE_MID = 8;
const WAVE_AMPLITUDE = 6;

/** One seamless sine period every 50 units, ending exactly on `length`. */
function wavePath(length: number): string {
    let path = `M0 ${WAVE_MID} Q ${WAVE_STEP / 2} ${WAVE_MID - WAVE_AMPLITUDE} ${WAVE_STEP} ${WAVE_MID}`;
    for (let x = WAVE_STEP * 2; x <= length; x += WAVE_STEP) path += ` T ${x} ${WAVE_MID}`;
    return path;
}

const WAVE_LOOP = wavePath(400);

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
    const radius = 15;
    const circumference = 2 * Math.PI * radius;
    const offset = progress === undefined ? 0 : circumference * (1 - progress / 100);
    const dash = progress === undefined ? `${circumference * 0.28} ${circumference * 0.72}` : `${circumference}`;
    return (
        <div
            {...props}
            className={circularProgressVariants({ size, className })}
            role="progressbar"
            aria-label={label}
            aria-valuemin={0}
            aria-valuemax={safeMax}
            aria-valuenow={value === undefined ? undefined : Number.isFinite(value) ? Math.min(safeMax, Math.max(0, value)) : 0}
            data-indeterminate={progress === undefined ? "true" : undefined}
            data-slot="circular-progress"
        >
            <div className={styles.circularSpinner}>
                <svg viewBox="0 0 40 40" aria-hidden="true">
                    <circle className={styles.circularTrack} cx="20" cy="20" r={radius} strokeWidth="4" />
                    <circle
                        className={styles.circularIndicator}
                        cx="20"
                        cy="20"
                        r={radius}
                        strokeWidth="4"
                        strokeDasharray={dash}
                        strokeDashoffset={offset}
                    />
                </svg>
            </div>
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
            <div className={styles.wavyMotion}>
                <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
                    <path className={styles.wavyTrack} d={WAVE_LOOP} />
                </svg>
            </div>
            <span className={styles.wavyClip}>
                <div className={styles.wavyMotion}>
                    <svg viewBox="0 0 400 16" preserveAspectRatio="none" aria-hidden="true">
                        <path className={styles.wavyIndicator} d={WAVE_LOOP} />
                    </svg>
                </div>
            </span>
        </div>
    );
}

export const ProgressIndicator = LinearProgress;
