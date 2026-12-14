"use client";

import {
    forwardRef,
    useState,
    type ComponentPropsWithoutRef,
    type ElementRef,
} from "react";
import * as SliderPrimitive from "@radix-ui/react-slider";
import styles from "../FormControls.module.css";

export type SliderProps = Omit<
    ComponentPropsWithoutRef<typeof SliderPrimitive.Root>,
    "asChild" | "children" | "className"
> & {
    label?: string;
    showValue?: boolean;
    valueFormatter?: (value: number, index: number) => string;
    className?: string;
    error?: boolean;
    name?: string;
    required?: boolean;
};

const Slider = forwardRef<ElementRef<typeof SliderPrimitive.Root>, SliderProps>(
    function Slider(
        {
            label,
            error = false,
            name,
            required = false,
            disabled = false,
            showValue = false,
            valueFormatter = (value) => String(value),
            value,
            defaultValue,
            onValueChange,
            min = 0,
            max = 100,
            orientation = "horizontal",
            className,
            ...props
        },
        ref,
    ) {
        const accessibleLabel = label ?? (props["aria-label"] as string | undefined);
        const accessibleLabelledBy = props["aria-labelledby"] as string | undefined;
        const [uncontrolledValue, setUncontrolledValue] = useState<number[]>(
            defaultValue ?? [min],
        );
        const currentValue = value ?? uncontrolledValue;

        const handleValueChange = (nextValue: number[]) => {
            if (value === undefined) setUncontrolledValue(nextValue);
            onValueChange?.(nextValue);
        };

        return (
            <div className={styles.sliderField} data-slot="slider-field">
                {(label || showValue) && (
                    <div className={styles.sliderLabelRow}>
                        {label && <span>{label}</span>}
                        {showValue && (
                            <output className={styles.sliderValue}>
                                {currentValue.map((item, index) => valueFormatter(item, index)).join(" – ")}
                            </output>
                        )}
                    </div>
                )}
                <SliderPrimitive.Root
                    {...props}
                    ref={ref}
                    min={min}
                    max={max}
                    orientation={orientation}
                    value={currentValue}
                    onValueChange={handleValueChange}
                    data-slot="slider"
                    data-invalid={error ? "true" : undefined}
                    aria-invalid={error || undefined}
                    aria-required={required || undefined}
                    disabled={disabled}
                    className={[
                        styles.sliderRoot,
                        orientation === "vertical" ? styles.sliderVertical : styles.sliderHorizontal,
                        className,
                    ].filter(Boolean).join(" ")}
                >
                    <SliderPrimitive.Track className={styles.sliderTrack}>
                        <SliderPrimitive.Range className={styles.sliderRange} />
                    </SliderPrimitive.Track>
                    {currentValue.map((_, index) => (
                        <SliderPrimitive.Thumb
                            key={index}
                            data-yakad-state=""
                            className={styles.sliderThumb}
                            aria-label={accessibleLabel ? (currentValue.length > 1 ? `${accessibleLabel} ${index + 1}` : accessibleLabel) : undefined}
                            aria-labelledby={accessibleLabelledBy}
                        />
                    ))}
                </SliderPrimitive.Root>
                {name && currentValue.map((item, index) => (
                    <input key={`${name}-${index}`} type="hidden" name={name} value={item} disabled={disabled} data-slot="slider-value-input" />
                ))}
            </div>
        );
    },
);

Slider.displayName = "Slider";

export { Slider };
