import React, { forwardRef } from "react";
import styles from "./SvgIcon.module.css";

export interface SvgIconProps extends React.HTMLAttributes<HTMLSpanElement> {
    /** Icon width and height in rem units. Defaults to 1.5rem. */
    size?: number;
    children?: React.ReactNode;
}

const SvgIcon = forwardRef<HTMLSpanElement, SvgIconProps>(
    function SvgIcon({ size, className, style, children, ...props }, ref) {
        const resolvedSize = typeof size === "number" && Number.isFinite(size) && size > 0
            ? size
            : undefined;
        const iconStyle = {
            ...style,
            ...(resolvedSize !== undefined ? { "--yakad-svg-icon-size": `${resolvedSize}rem` } : {}),
        } as React.CSSProperties;

        return (
            <span
                {...props}
                ref={ref}
                data-slot="svg-icon"
                className={[styles.root, className].filter(Boolean).join(" ")}
                style={iconStyle}
            >
                {children}
            </span>
        );
    },
);

SvgIcon.displayName = "SvgIcon";

export { SvgIcon };
