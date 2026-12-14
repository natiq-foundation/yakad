import {
    forwardRef,
    type TextareaHTMLAttributes,
} from "react";
import styles from "../FormControls.module.css";

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    error?: boolean;
    resize?: "none" | "vertical" | "both";
}

const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(
    function TextArea({ error = false, resize = "vertical", className, ...props }, ref) {
        const ariaInvalid = props["aria-invalid"];
        const invalid = error || ariaInvalid === true || ariaInvalid === "true";
        const resizeClass = {
            none: styles.textAreaResizeNone,
            vertical: styles.textAreaResizeVertical,
            both: styles.textAreaResizeBoth,
        }[resize];
        return (
            <textarea
                {...props}
                ref={ref}
                data-slot="textarea"
                data-yakad-state=""
                data-invalid={invalid ? "true" : undefined}
                aria-invalid={invalid || undefined}
                className={[
                    styles.textArea,
                    resizeClass,
                    className,
                ].filter(Boolean).join(" ")}
            />
        );
    },
);

TextArea.displayName = "TextArea";

export { TextArea };
