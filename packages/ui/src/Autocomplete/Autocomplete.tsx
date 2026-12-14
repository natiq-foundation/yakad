"use client";

import {
    useEffect,
    useId,
    useMemo,
    useRef,
    useState,
    type KeyboardEvent,
    type ReactNode,
} from "react";
import styles from "../FormControls.module.css";

export interface AutocompleteOption {
    value: string;
    label: string;
    disabled?: boolean;
}

export interface AutocompleteProps {
    id?: string;
    name?: string;
    label?: ReactNode;
    ariaLabel?: string;
    options: AutocompleteOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string | undefined, option?: AutocompleteOption) => void;
    inputValue?: string;
    defaultInputValue?: string;
    onInputValueChange?: (value: string) => void;
    filterOptions?: (option: AutocompleteOption, query: string) => boolean;
    placeholder?: string;
    emptyMessage?: ReactNode;
    requiredMessage?: string;
    loading?: boolean;
    disabled?: boolean;
    required?: boolean;
    error?: boolean;
    "aria-invalid"?: boolean | "true" | "false";
    "aria-describedby"?: string;
    "aria-labelledby"?: string;
    className?: string;
}

const defaultFilter = (option: AutocompleteOption, query: string) =>
    option.label.toLocaleLowerCase().includes(query.toLocaleLowerCase());

const Autocomplete = ({
    id,
    name,
    label,
    ariaLabel = "Choose an option",
    options,
    value,
    defaultValue,
    onValueChange,
    inputValue,
    defaultInputValue,
    onInputValueChange,
    filterOptions = defaultFilter,
    placeholder = "Search options",
    emptyMessage = "No results found",
    requiredMessage = "Choose an option from the list.",
    loading = false,
    disabled = false,
    required = false,
    error = false,
    "aria-invalid": ariaInvalid,
    "aria-describedby": ariaDescribedBy,
    "aria-labelledby": ariaLabelledBy,
    className,
}: AutocompleteProps) => {
    const generatedId = useId();
    const controlId = id ?? generatedId;
    const [internalValue, setInternalValue] = useState<string | undefined>(defaultValue);
    const selectedValue = value ?? internalValue;
    const selectedOption = options.find((option) => option.value === selectedValue);
    const selectedOptionLabel = selectedOption?.label;
    const [internalInput, setInternalInput] = useState(
        defaultInputValue ?? selectedOptionLabel ?? "",
    );
    const query = inputValue ?? internalInput;
    const [open, setOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);
    const listboxId = `${controlId}-listbox`;
    const inputRef = useRef<HTMLInputElement>(null);
    const invalid = Boolean(error) || ariaInvalid === true || ariaInvalid === "true";
    const accessibleLabel = typeof label === "string" || typeof label === "number" ? String(label) : ariaLabel;

    useEffect(() => {
        if (inputValue === undefined && selectedOptionLabel && !open) {
            setInternalInput(selectedOptionLabel);
        }
    }, [selectedValue, selectedOptionLabel, inputValue, open]);

    useEffect(() => {
        inputRef.current?.setCustomValidity(
            required && !selectedValue && query ? requiredMessage : "",
        );
    }, [required, requiredMessage, selectedValue, query]);

    const filteredOptions = useMemo(
        () => options.filter((option) => filterOptions(option, query)),
        [options, query, filterOptions],
    );

    const updateQuery = (nextQuery: string) => {
        if (inputValue === undefined) setInternalInput(nextQuery);
        onInputValueChange?.(nextQuery);
        if (required) inputRef.current?.setCustomValidity(requiredMessage);
        setActiveIndex(-1);
        setOpen(true);
    };

    const chooseOption = (option: AutocompleteOption) => {
        if (option.disabled) return;
        if (value === undefined) setInternalValue(option.value);
        if (inputValue === undefined) setInternalInput(option.label);
        onValueChange?.(option.value, option);
        onInputValueChange?.(option.label);
        inputRef.current?.setCustomValidity("");
        setOpen(false);
        setActiveIndex(-1);
    };

    const findEnabledIndex = (start: number, direction: 1 | -1) => {
        if (filteredOptions.length === 0) return -1;
        for (let step = 0; step < filteredOptions.length; step += 1) {
            const index = (start + direction * step + filteredOptions.length) % filteredOptions.length;
            if (!filteredOptions[index]?.disabled) return index;
        }
        return -1;
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key === "ArrowDown") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((index) => findEnabledIndex(index < 0 ? 0 : index + 1, 1));
        } else if (event.key === "ArrowUp") {
            event.preventDefault();
            setOpen(true);
            setActiveIndex((index) => findEnabledIndex(index < 0 ? filteredOptions.length - 1 : index - 1, -1));
        } else if (event.key === "Enter" && open && activeIndex >= 0) {
            event.preventDefault();
            const option = filteredOptions[activeIndex];
            if (option) chooseOption(option);
        } else if (event.key === "Escape") {
            setOpen(false);
            setActiveIndex(-1);
        }
    };

    return (
        <div
            className={[styles.autocomplete, className].filter(Boolean).join(" ")}
            data-slot="autocomplete"
            data-invalid={invalid ? "true" : undefined}
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setOpen(false);
            }}
        >
            {label && <label className={styles.formLabel} htmlFor={controlId}>{label}</label>}
            <input
                id={controlId}
                ref={inputRef}
                data-yakad-state=""
                className={styles.autocompleteInput}
                role="combobox"
                aria-autocomplete="list"
                aria-label={accessibleLabel}
                aria-expanded={open}
                aria-controls={listboxId}
                aria-activedescendant={open && activeIndex >= 0 ? `${listboxId}-option-${activeIndex}` : undefined}
                aria-invalid={invalid || undefined}
                aria-describedby={ariaDescribedBy}
                aria-labelledby={ariaLabelledBy}
                aria-required={required || undefined}
                autoComplete="off"
                placeholder={placeholder}
                value={query}
                disabled={disabled}
                required={required}
                onFocus={() => setOpen(true)}
                onChange={(event) => updateQuery(event.currentTarget.value)}
                onKeyDown={handleKeyDown}
            />
            {name && <input type="hidden" name={name} value={selectedValue ?? ""} disabled={disabled} />}
            {open && (
                <div id={listboxId} role="listbox" aria-label={accessibleLabel} className={styles.autocompleteList}>
                    {loading ? (
                        <div className={styles.autocompleteEmpty} role="status">Loading…</div>
                    ) : filteredOptions.length > 0 ? (
                        filteredOptions.map((option, index) => (
                            <button
                                key={option.value}
                                id={`${listboxId}-option-${index}`}
                                type="button"
                                role="option"
                                aria-selected={option.value === selectedValue}
                                disabled={option.disabled}
                                data-active={index === activeIndex ? "true" : "false"}
                                data-yakad-state=""
                                className={styles.autocompleteOption}
                                onMouseDown={(event) => event.preventDefault()}
                                onClick={() => chooseOption(option)}
                            >
                                {option.label}
                            </button>
                        ))
                    ) : (
                        <div className={styles.autocompleteEmpty}>{emptyMessage}</div>
                    )}
                </div>
            )}
        </div>
    );
};

Autocomplete.displayName = "Autocomplete";

export { Autocomplete };
