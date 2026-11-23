# Admin ticket 54 — Technical implementation

## Files (all under `apps/admin/src/pages/UniformsPage/`)

| File | Change |
|---|---|
| `UniformsStrip/UniformsStrip.tsx` | one-row layout (`flex flex-wrap items-center gap-x-8 gap-y-1`), two `UniformsStripItem` children |
| `UniformsStrip/UniformsStripItem/` (new) | label, status text with dot, link; one component per file |
| `UniformsStrip/UniformsStrip.hooks.ts` | unchanged (`pageTextPath`, `documentsPath`) |
| `UniformsPage.constants.ts` | `UNIFORMS_STRIP_COPY`: `supplierStatus`, `supplierLink = "Edit"`, `supplierLinkLabel`, `guideLink = "Change"`, `guideUploadLink = "Upload"`, `guideLinkLabel`; new `UNIFORMS_PAGE_COPY.description` |
| `UniformOptionDialog/UniformOptionDialog.tsx` | hint under the description field |
| `UniformOptionDialog/UniformOptionDialog.constants` (or the page constants) | `descriptionHint` copy |

## Notes

- Dot colour from `var(--color-success)` and `var(--color-warning)`; both tokens already exist (the tile uses the warning pair). Confirm `--color-success` in `theme-defaults.scss` before use; if absent use `--color-primary` for set and `--color-warning` for unset.
- Strip content is the same data as today (`guideDocument`), no new query.

## Commands

`pnpm -r typecheck` and `npx eslint --fix <each changed file>` (zero warnings).
