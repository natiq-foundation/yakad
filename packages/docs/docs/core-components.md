# Core Components

## Button

`Button` supports `filled`, `tonal`, `elevated`, `outlined`, and `text` variants; five expressive sizes; `round` and `square` shapes; native disabled behavior; and Radix `Slot` composition through `asChild`.

```tsx
<Button variant="filled" size="medium">Save changes</Button>
<Button variant="outlined" size="small">Cancel</Button>
<Button asChild>
  <a href="/settings">Settings</a>
</Button>
```

## IconButton

Use `IconButton` for an icon-only action. An accessible name is required through `aria-label`.

```tsx
<IconButton aria-label="Close" variant="text">
  <CloseIcon aria-hidden="true" />
</IconButton>
```

## Card

Cards support `elevated`, `filled`, and `outlined` variants. Content padding defaults to the Yakad `large` spacing token and can be overridden with a spacing alias, CSS length, or responsive window-width map.

```tsx
<Card variant="elevated" padding={{ compact: "medium", expanded: "large" }}>
  <CardHeader>
    <div>
      <CardTitle>Account overview</CardTitle>
      <CardDescription>Your current workspace status</CardDescription>
    </div>
    <CardIcon><AccountIcon aria-hidden="true" /></CardIcon>
  </CardHeader>
  <CardContent>...</CardContent>
  <CardActions>
    <Button variant="text">View details</Button>
  </CardActions>
</Card>
```

Set `interactive` only when the card itself represents one action. Import that card from `@yakad/ui/client` so it receives button semantics and keyboard activation. The static card from `@yakad/ui` does not install keyboard handlers. Avoid placing other interactive controls inside an interactive card. Use a regular non-interactive Card when its content contains links, buttons, inputs, or other controls.

## ButtonGroup

`ButtonGroup` provides a horizontal or vertical semantic group. Its styles ship with Yakad and do not depend on Tailwind CSS in the consuming application.

```tsx
<ButtonGroup orientation="horizontal" aria-label="Text alignment">
  <Button variant="outlined">Left</Button>
  <Button variant="outlined">Center</Button>
  <Button variant="outlined">Right</Button>
</ButtonGroup>
```
