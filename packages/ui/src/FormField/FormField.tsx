"use client";

import {
    cloneElement,
    createContext,
    isValidElement,
    useContext,
    useId,
    type HTMLAttributes,
    type LabelHTMLAttributes,
    type ReactElement,
    type ReactNode,
} from "react";
import styles from "../FormControls.module.css";

interface FormFieldContextValue {
    id: string;
    name?: string;
    labelId: string;
    descriptionId: string;
    messageId: string;
    disabled: boolean;
    required: boolean;
    invalid: boolean;
    message?: ReactNode;
}

const FormFieldContext = createContext<FormFieldContextValue | null>(null);

export interface FormFieldProps extends Omit<HTMLAttributes<HTMLDivElement>, "id"> {
    id?: string;
    name?: string;
    disabled?: boolean;
    required?: boolean;
    error?: boolean | string;
}

function FormField({
    id,
    name,
    disabled = false,
    required = false,
    error = false,
    className,
    children,
    ...props
}: FormFieldProps) {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const message = typeof error === "string" ? error : undefined;
    const invalid = Boolean(error);

    const context: FormFieldContextValue = {
        id: controlId,
        name,
        labelId: `${controlId}-label`,
        descriptionId: `${controlId}-description`,
        messageId: `${controlId}-message`,
        disabled,
        required,
        invalid,
        message,
    };

    return (
        <FormFieldContext.Provider value={context}>
            <div
                {...props}
                className={[styles.formField, className].filter(Boolean).join(" ")}
                data-slot="form-field"
                data-invalid={invalid ? "true" : undefined}
                data-disabled={disabled ? "true" : undefined}
            >
                {children}
            </div>
        </FormFieldContext.Provider>
    );
}

export type FormLabelProps = LabelHTMLAttributes<HTMLLabelElement>;
function FormLabel({ className, htmlFor, ...props }: FormLabelProps) {
    const field = useContext(FormFieldContext);
    return (
        <label
            {...props}
            id={props.id ?? field?.labelId}
            htmlFor={htmlFor ?? field?.id}
            data-slot="form-label"
            data-disabled={field?.disabled ? "true" : undefined}
            className={[styles.formLabel, className].filter(Boolean).join(" ")}
        />
    );
}

export type FormDescriptionProps = HTMLAttributes<HTMLParagraphElement>;
function FormDescription({ id, className, ...props }: FormDescriptionProps) {
    const field = useContext(FormFieldContext);
    return (
        <p
            {...props}
            id={id ?? field?.descriptionId}
            data-slot="form-description"
            className={[styles.formDescription, className].filter(Boolean).join(" ")}
        />
    );
}

export type FormMessageProps = HTMLAttributes<HTMLParagraphElement>;
function FormMessage({ id, className, children, ...props }: FormMessageProps) {
    const field = useContext(FormFieldContext);
    const content = children ?? field?.message;
    if (!content || !field?.invalid) return null;

    return (
        <p
            {...props}
            id={id ?? field.messageId}
            data-slot="form-message"
            role="alert"
            className={[styles.formMessage, className].filter(Boolean).join(" ")}
        >
            {content}
        </p>
    );
}

export interface FormControlProps {
    children: ReactElement;
}
function FormControl({ children }: FormControlProps) {
    const field = useContext(FormFieldContext);
    if (!field || !isValidElement(children)) return children;

    const control = children as ReactElement<Record<string, unknown>>;
    const childProps = control.props as Record<string, unknown>;
    const existingDescription = typeof childProps["aria-describedby"] === "string"
        ? childProps["aria-describedby"]
        : undefined;
    const existingLabel = typeof childProps["aria-labelledby"] === "string"
        ? childProps["aria-labelledby"]
        : undefined;
    const labelledBy = [existingLabel, field.labelId].filter(Boolean).join(" ");
    const describedBy = [
        existingDescription,
        field.descriptionId,
        field.invalid ? field.messageId : undefined,
    ].filter(Boolean).join(" ");

    return cloneElement(control, {
        id: (childProps.id as string | undefined) ?? field.id,
        name: (childProps.name as string | undefined) ?? field.name,
        disabled: (childProps.disabled as boolean | undefined) ?? field.disabled,
        required: (childProps.required as boolean | undefined) ?? field.required,
        "aria-invalid": field.invalid || childProps["aria-invalid"] || undefined,
        "aria-labelledby": labelledBy || undefined,
        "aria-describedby": describedBy || undefined,
        "data-slot": childProps["data-slot"] ?? "form-control",
    });
}

FormField.displayName = "FormField";
FormLabel.displayName = "FormLabel";
FormDescription.displayName = "FormDescription";
FormMessage.displayName = "FormMessage";
FormControl.displayName = "FormControl";

export {
    FormField,
    FormLabel,
    FormDescription,
    FormMessage,
    FormControl,
};
