# Admin ticket 54 — Uniforms info strip

## Parent

`tickets/40-uniforms-ux-polish`

## Why

Seen in the browser: the Supplier note and Full uniform guide are two large bordered cells (about 160 px tall) above the groups, mostly explanation text and an underlined link. Neither is edited here, yet they take the best part of the screen. The page description above them also joins two unrelated instructions (order on the website; every photo needs a caption and description).

## End state

- One slim row (about 48 px) replaces the two-cell card: two items side by side, each "label, status, link" on one line, wrapping to two lines below 768 px.
  - Supplier note: "Supplier note · edited in Page text" with the link "Edit" going to Page text.
  - Uniform guide: the document name if there is one, otherwise "No uniform guide uploaded yet", with the link "Change" going to Documents (when none exists the link reads "Upload").
- Status uses plain text with a small status dot token (`--color-success` when a guide exists, `--color-warning` when none). No new card chrome: a single 1 px `--color-line` border row, white background.
- The page description becomes: "Parents see these groups on the Resources page, in this order. Drag a group to reorder." The caption and description rule moves to the option dialog, where it is acted on (an inline hint above the description field: "Describe the photo for people who cannot see it.").
- Links keep their accessible names unique ("Edit supplier note in Page text", "Change uniform guide in Documents") via `aria-label`.

## Builds on

- `apps/admin/tickets/22-uniforms`

## References

- `apps/admin/src/pages/UniformsPage/{UniformsStrip,UniformsPage.constants.ts,UniformOptionDialog}`
- `apps/admin/src/constants/routes.ts`
