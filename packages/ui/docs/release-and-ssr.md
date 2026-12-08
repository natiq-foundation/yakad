# Release and SSR checklist

## Supported package entry points

- `@yakad/ui` resolves to the compiled JavaScript entry and its declaration file.
- `@yakad/ui/styles.css` is the public global stylesheet entry point.
- Component CSS Modules are copied into `dist` by the package build and remain
  available to application bundlers through the compiled component imports.

## Build and stylesheet generation

Run `npm run build`. The theme generator writes:

- `dist/theme/theme.css`
- `styles.css`

The public stylesheet imports generated color roles, generated theme variables,
light and dark color-scheme declarations, and the low-specificity document
foundations. Import `@yakad/ui/styles.css` once in the application root.

## React and Next.js SSR

`YakadDocument` is server-compatible and renders the `html`, `head`, and `body`
document structure. In Next.js App Router, use it from the root layout and keep
Next.js route metadata in the framework's `metadata` export. Interactive YAKAD
components own their client boundaries; server components can compose them
without marking the entire route as a client component.

## Quality gate

Before publishing, run:

```bash
npm run typecheck
npm run lint
npm run test
npm run build
npm run pack:check
```

`npm run pack:check` uses `npm pack --dry-run --ignore-scripts`; it previews the
package contents and does not publish to the registry.

## Release safety

- Confirm the package version and changelog before publishing.
- Confirm `dist/index.js`, `dist/index.d.ts`, and `styles.css` exist after
  build.
- Confirm `npm pack --dry-run` includes `dist`, `styles.css`, README, LICENSE,
  and docs.
- Test installation in a separate React 19 / Next.js App Router consumer app.
