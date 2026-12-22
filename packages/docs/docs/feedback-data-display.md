# Feedback & Data Display

Phase 7 adds feedback and data-display primitives to `@yakad/ui`.

## Feedback

### Snackbar

Place one `SnackbarProvider` near the application root, then call `useSnackbar`
from descendants. Notifications are queued in insertion order. One snackbar is
visible at a time, which matches the Material snackbar. `maxVisible` can raise
that limit; dismissing an entry reveals the next queued entry. Set `duration: 0`
for a persistent notification.

The bar uses inverse surface, inverse on-surface, and inverse primary. `variant`
does not add success, warning, or error color roles. `error` sets `role="alert"`.
`success` and `warning` are deprecated: they only show an icon in the content
color, and the outcome should live in the message instead.

```tsx
import { SnackbarProvider, useSnackbar, Button } from "@yakad/ui/client";

function SaveButton() {
    const { enqueueSnackbar } = useSnackbar();

    return (
        <Button
            onClick={() => enqueueSnackbar({
                message: "Changes saved",
                action: { label: "Undo", onAction: () => {} },
            })}
        >
            Save
        </Button>
    );
}

export function App() {
    return (
        <SnackbarProvider>
            <SaveButton />
        </SnackbarProvider>
    );
}
```

The provider is a Client Component. It renders its notification viewport in the
provider subtree and does not access browser globals during server rendering.

### Badge

`Badge` supports numeric or textual values, dot mode, max values, zero
visibility, tone and overlap. Supply `label` when the visible value needs a
custom accessible name.

```tsx
<Badge value={12} max={9} label="12 unread messages">
    <IconButton aria-label="Messages" />
</Badge>
```

### Progress and loading

`LinearProgress`, `CircularProgress`, and `WavyProgress` accept a `label`.
Omit `value` for indeterminate progress; provide `value` and optional `max`
for determinate progress. `LoadingIndicator` is the expressive loading
indicator: a shape that morphs through the corner scale. `variant="uncontained"`
is the default. `variant="contained"` draws that shape inside a
primary-container track. It requires no consumer styling.

## Data display

### List

`List` provides semantic list structure and optional dividers/density.
`ListItem` supports leading, headline, supporting, overline, and trailing
content, plus link and button interaction.

```tsx
<List dividers>
    <ListItem
        headline="Account"
        supporting="Manage your profile"
        leading={<Avatar />}
        href="/account"
    />
</List>
```

### DataTable

`DataTable` is a typed UI table with a small built-in data model rather than a
third-party table-engine dependency.

- Client sorting is stable and requires a `sortValue` on sortable columns.
- Set `manualSorting` and control `sorting`/`onSortingChange` for server sorting.
- Optional global filtering uses column `filterValue`, `sortValue`, or primitive `accessor` results.
- Set `manualFiltering` and control `globalFilter`/`onGlobalFilterChange` for server filtering.
- Client pagination is built in.
- Set `manualPagination`, `pageCount`, and `totalRows` for server pagination.
- Row selection can be uncontrolled or controlled through
  `rowSelection`/`onRowSelectionChange`.
- Column visibility can be controlled through `columnVisibility` and
  `onColumnVisibilityChange`; set `enableColumnVisibility` to show the built-in
  column chooser.
- Provide `getRowId` for stable row identity, especially when data is sorted,
  paginated, or loaded remotely.

```tsx
<DataTable
    label="Users"
    data={users}
    getRowId={(user) => user.id}
    selectable
    filterable
    columns={[
        {
            id: "name",
            header: "Name",
            accessor: (user) => user.name,
            sortValue: (user) => user.name,
            sortable: true,
        },
        {
            id: "email",
            header: "Email",
            accessor: (user) => user.email,
        },
    ]}
/>
```

All component visuals are provided by YAKAD CSS Modules and generated Material
semantic tokens. Consumers do not need to supply `className` or `style`.
