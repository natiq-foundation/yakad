# YAKAD Form & Selection System

Phase 5 introduces a consistent Material 3 Expressive form and selection layer.
The components use YAKAD CSS Modules and generated `--md-comp-form-*` tokens;
consumers do not need to add HTML wrappers, utility classes, or inline styles.

## Components

- `FormField`, `FormLabel`, `FormControl`, `FormDescription`, `FormMessage`
- `Switch`
- `Slider`
- `Chip`, `ChipGroup`
- `Select`, `SelectTrigger`, `SelectValue`, `SelectContent`, `SelectItem`, `SelectLabel`, `SelectGroup`, `SelectSeparator`
- `SearchBar`
- `Autocomplete`
- `TextArea`
- `DatePicker`
- `TimePicker`

## Examples

```tsx
import { Input, TextArea } from "@yakad/ui";
import {
    FormField,
    FormLabel,
    FormControl,
    FormDescription,
    FormMessage,
    Switch,
    Slider,
    Chip,
    ChipGroup,
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
    SearchBar,
    Autocomplete,
    DatePicker,
    TimePicker,
} from "@yakad/ui/client";

export function PreferencesForm() {
    return (
        <FormField name="displayName" required error="This field is required">
            <FormLabel>Display name</FormLabel>
            <FormControl>
                <Input placeholder="Your name" />
            </FormControl>
            <FormDescription>This name is visible to other people.</FormDescription>
            <FormMessage />
        </FormField>
    );
}
```

```tsx
<Switch checked={enabled} onCheckedChange={setEnabled} aria-label="Enable notifications" />
<Slider label="Volume" min={0} max={100} value={[volume]} onValueChange={([next]) => setVolume(next)} showValue />

<ChipGroup label="Filters">
    <Chip variant="filter" selected={active} onSelectedChange={setActive}>Favorites</Chip>
    <Chip variant="assist">Explore</Chip>
</ChipGroup>

<Select value={country} onValueChange={setCountry}>
    <SelectTrigger><SelectValue placeholder="Choose a country" /></SelectTrigger>
    <SelectContent>
        <SelectItem value="de">Germany</SelectItem>
        <SelectItem value="fr">France</SelectItem>
    </SelectContent>
</Select>

<SearchBar value={query} onValueChange={setQuery} label="Search products" />
<Autocomplete options={options} value={country} onValueChange={setCountry} label="Country" />
<TextArea rows={4} placeholder="Write a message" />
<DatePicker value={date} onValueChange={setDate} label="Date" locale="en-GB" />
<TimePicker value={time} onValueChange={setTime} label="Time" format="24h" />
<TimePicker value={time} onValueChange={setTime} label="Time" mode="input" />
```

## Form integration

`FormField` creates a stable control ID and provides `name`, `disabled`, `required`, and validation state to `FormControl`. `FormControl` clones its single control child and connects `aria-invalid` and `aria-describedby` to the field description and message. Use `error` as a message string to render it automatically through `FormMessage`.

## Rendering boundaries

Interactive controls (`Switch`, `Slider`, `Chip`, `Select`, `SearchBar`, `Autocomplete`, `FormField`, `DatePicker`, and `TimePicker`) declare a client boundary. `TextArea` remains server-compatible. Date and time values use stable strings (`YYYY-MM-DD` and `HH:mm`) so they can be passed through Server Component props and form submissions.

## Accessibility and localization

- Prefer an explicit `aria-label` for icon-only controls.
- `Select` delegates keyboard and focus behavior to Radix UI.
- `Autocomplete` implements combobox/listbox semantics and Arrow, Enter, and Escape handling.
- `DatePicker` accepts a locale and week-start preference; date values remain ISO calendar dates.
- `TimePicker` defaults to an accessible clock dial and also supports `mode="input"`; it accepts a locale, 12-hour or 24-hour presentation, and a minute step.
- Form components use semantic color roles, focus-visible outlines, reduced-motion handling, and forced-colors fallbacks.

### Required validation for composite pickers

`DatePicker` and `TimePicker` render button triggers and submit their ISO/time value through a hidden input when `name` is provided. Their `required` prop exposes the required state to assistive technology; native browser constraint validation does not validate a hidden input. Validate the selected value in the form layer and pass the resulting message through `error` (or `FormField error`). `Autocomplete` additionally applies custom validity until an option is selected.
