import {
    forwardRef,
    type ComponentPropsWithoutRef,
} from "react";

export type VisuallyHiddenProps = ComponentPropsWithoutRef<"span">;

/** Visually hides content while keeping it available to assistive technology. */
export const VisuallyHidden = forwardRef<HTMLSpanElement, VisuallyHiddenProps>(
    ({ className, ...props }, ref) => (
        <span
            {...props}
            ref={ref}
            className={["yakad-visually-hidden", className]
                .filter(Boolean)
                .join(" ")}
        />
    ),
);

VisuallyHidden.displayName = "VisuallyHidden";
