import { forwardRef, type ComponentPropsWithoutRef } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import styles from "./Form.module.css";

const formVariants = cva(styles.root, {
    variants: {
        gap: {
            small: styles.small,
            medium: null,
            large: styles.large,
        },
    },
    defaultVariants: {
        gap: "medium",
    },
});

export interface FormProps
    extends ComponentPropsWithoutRef<"form">,
        VariantProps<typeof formVariants> {}

const Form = forwardRef<HTMLFormElement, FormProps>(
    function Form({ gap, className, ...props }, ref) {
        return (
            <form
                {...props}
                ref={ref}
                data-slot="form"
                className={formVariants({ gap, className })}
            />
        );
    },
);

Form.displayName = "Form";

export { Form, formVariants };
