import {
    forwardRef,
    type ComponentPropsWithoutRef,
} from "react";
import styles from "./Surface.module.css";

export type SurfaceTone =
    | "surface"
    | "surface-container-lowest"
    | "surface-container-low"
    | "surface-container"
    | "surface-container-high"
    | "surface-container-highest";

export type SurfaceElevation = 0 | 1 | 2 | 3 | 4 | 5;

export interface SurfaceProps extends ComponentPropsWithoutRef<"div"> {
    tone?: SurfaceTone;
    elevation?: SurfaceElevation;
}

/**
 * Semantic surface primitive. It uses system color roles rather than fixed
 * colors, so Light/Dark and generated color schemes remain in sync.
 */
export const Surface = forwardRef<HTMLDivElement, SurfaceProps>(
    (
        {
            tone = "surface",
            elevation = 0,
            className,
            ...props
        },
        ref,
    ) => (
        <div
            {...props}
            ref={ref}
            data-tone={tone}
            data-elevation={elevation}
            className={[styles.root, className].filter(Boolean).join(" ")}
        />
    ),
);

Surface.displayName = "Surface";
