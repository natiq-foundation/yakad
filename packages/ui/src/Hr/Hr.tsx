import React from "react";
import { dividerVariants, type DividerVariant } from "../Divider/Divider";

export interface HrProps extends React.HTMLAttributes<HTMLHRElement> {
    /** @deprecated Prefer `Divider` with `variant`. */
    variant?: DividerVariant;
    /** @deprecated Prefer the theme's divider thickness token. Value is in rem. */
    height?: number;
    /** @deprecated Prefer layout gap or margin tokens. Value is in rem. */
    marginx?: number;
}

const Hr = React.forwardRef<HTMLHRElement, HrProps>(
    function Hr({ variant = "solid", height, marginx, className, style, ...props }, ref) {
        const dividerStyle = {
            ...style,
            ...(height !== undefined ? { "--yakad-divider-thickness": `${height}rem` } : {}),
            ...(marginx !== undefined ? { marginBlock: `${marginx}rem` } : {}),
        } as React.CSSProperties;

        return (
            <hr
                {...props}
                ref={ref}
                data-slot="hr"
                className={dividerVariants({ orientation: "horizontal", variant, className })}
                style={dividerStyle}
            />
        );
    },
);

Hr.displayName = "Hr";

export { Hr };
