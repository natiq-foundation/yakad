import {
    forwardRef,
    type ComponentPropsWithoutRef,
} from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Divider.module.css";

const dividerVariants = cva(styles.root, {
    variants: {
        orientation: {
            horizontal: styles.horizontal,
            vertical: styles.vertical,
        },
        variant: {
            solid: styles.solid,
            dotted: styles.dotted,
            dashed: styles.dashed,
            shortLine: styles.shortLine,
        },
    },
    defaultVariants: {
        orientation: "horizontal",
        variant: "solid",
    },
});

export type DividerOrientation = "horizontal" | "vertical";
export type DividerVariant = "solid" | "dotted" | "dashed" | "shortLine";

export type DividerProps = Omit<ComponentPropsWithoutRef<"div">, "role"> &
    VariantProps<typeof dividerVariants> & {
        orientation?: DividerOrientation;
        variant?: DividerVariant;
        /** Identifies this element's YAKAD component slot. */
        "data-slot"?: string;
        /** Removes separator semantics when the divider is purely decorative. */
        decorative?: boolean;
    };

const Divider = forwardRef<HTMLDivElement, DividerProps>(
    function Divider(
        {
            orientation = "horizontal",
            variant = "solid",
            decorative = false,
            className,
            "data-slot": dataSlot = "divider",
            ...props
        },
        ref,
    ) {
        return (
            <div
                {...props}
                ref={ref}
                data-slot={dataSlot}
                data-orientation={orientation}
                data-variant={variant}
                role={decorative ? "presentation" : "separator"}
                aria-orientation={decorative ? undefined : orientation}
                aria-hidden={decorative ? true : undefined}
                className={dividerVariants({ orientation, variant, className })}
            />
        );
    },
);

Divider.displayName = "Divider";

export { Divider, dividerVariants };
