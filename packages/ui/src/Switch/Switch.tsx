"use client";

import {
    forwardRef,
    type ComponentPropsWithoutRef,
    type ElementRef,
} from "react";
import * as SwitchPrimitive from "@radix-ui/react-switch";
import styles from "../FormControls.module.css";

export type SwitchProps = Omit<
    ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
    "asChild"
> & {
    error?: boolean;
};

const Switch = forwardRef<ElementRef<typeof SwitchPrimitive.Root>, SwitchProps>(
    function Switch({ error = false, className, ...props }, ref) {
        return (
            <SwitchPrimitive.Root
                {...props}
                ref={ref}
                data-slot="switch"
                data-yakad-state=""
                data-invalid={error ? "true" : undefined}
                aria-invalid={error || undefined}
                className={[styles.switchRoot, className].filter(Boolean).join(" ")}
            >
                <SwitchPrimitive.Thumb className={styles.switchThumb} />
            </SwitchPrimitive.Root>
        );
    },
);

Switch.displayName = "Switch";

export { Switch };
