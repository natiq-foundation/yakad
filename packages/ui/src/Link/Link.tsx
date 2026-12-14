import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Link.module.css";

const linkVariants = cva(styles.root, {
    variants: {
        underline: {
            always: styles.always,
            hover: styles.hover,
            none: null,
        },
    },
    defaultVariants: {
        underline: "hover",
    },
});

export interface LinkProps
    extends ComponentPropsWithoutRef<"a">,
        VariantProps<typeof linkVariants> {}

const Link = forwardRef<HTMLAnchorElement, LinkProps>(
    function Link({ underline, className, ...props }, ref) {
        return (
            <a
                {...props}
                ref={ref}
                data-slot="link"
                className={linkVariants({ underline, className })}
            />
        );
    },
);

Link.displayName = "Link";

export { Link, linkVariants };
