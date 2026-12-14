import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Image.module.css";

const imageVariants = cva(styles.root, {
    variants: {
        shape: {
            rounded: styles.rounded,
            circular: styles.circular,
            square: styles.square,
        },
        fit: {
            cover: null,
            contain: styles.contain,
        },
    },
    defaultVariants: {
        shape: "rounded",
        fit: "cover",
    },
});

export interface ImageProps
    extends Omit<ComponentPropsWithoutRef<"img">, "alt">,
        VariantProps<typeof imageVariants> {
    alt: string;
}

const Image = forwardRef<HTMLImageElement, ImageProps>(
    function Image({ alt, shape, fit, className, ...props }, ref) {
        return (
            <img
                {...props}
                ref={ref}
                alt={alt}
                data-slot="image"
                className={imageVariants({ shape, fit, className })}
            />
        );
    },
);

Image.displayName = "Image";

export { Image, imageVariants };
