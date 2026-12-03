import {
    forwardRef,
    type ComponentPropsWithoutRef,
} from "react";

export type FocusRingProps = ComponentPropsWithoutRef<"div">;

/**
 * Adds a visible focus indicator when a descendant receives keyboard focus.
 * The wrapper does not change the semantics of its children.
 */
export const FocusRing = forwardRef<HTMLDivElement, FocusRingProps>(
    ({ className, ...props }, ref) => (
        <div
            {...props}
            ref={ref}
            className={["yakad-focus-ring", className]
                .filter(Boolean)
                .join(" ")}
        />
    ),
);

FocusRing.displayName = "FocusRing";
