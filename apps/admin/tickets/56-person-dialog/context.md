# Admin ticket 56 — Person dialog

## Parent

`tickets/41-people-redesign`

## Why

Adding or changing a person should never take staff off the roster. A modal keeps the list in view and lets them add several people in a row. The modal's main job is to show, live, how the person will appear on the website, so the gender-worded title rule is obvious without reading help text.

## End state

- Clicking a row or the topbar plus opens the **person modal** at `?edit=<id>` (deep-linkable; the Review screen can link to it). Closing removes the param. Optional `&focus=photo|consent|visibility|role|name` focuses and scrolls to that field on open.
- **Layout (desktop, ~860 px):** two columns.
  - Left: card "Details" with the fields. Students also get the consent card below it (ticket 57).
  - Right: the **"On the website" preview card** (a live render of the public person card: 4:5 photo or initials, name with honorific, derived or overridden title), then the photo field.
  - Phone (under 640 px): the modal fills the screen (`.person-dialog` in `globals.scss`), the photo card is capped at 14rem and sits directly under the header, fields stack, and the footer stays visible.
- **Photo is the control (chat-app style):** the photo inside the "On the website" card is the upload button. Hover or focus shows a camera scrim ("Change photo"); with no photo the tile says "Add photo". On a touch screen (no hover) a camera badge is always visible and the whole tile is the tap target. Choosing a file runs the normal flow (resize, then the photo description) in place of the tile, then the new photo replaces the old. Below the card: the photo description field and "Remove photo". Built as the shared `ImageTileInput` in `components/ImageField` so Athletics can reuse it.
- **Header:** person's name (or "New staff member" / "New student leader" while empty), status badge, issue chips, and icon buttons with tooltips: Archive/Restore, Delete. No overflow menu. Delete is only offered for people that were never published (a pure draft create); otherwise Archive. Delete asks to confirm with `PopConfirmButton`.
- **Reason line** under the header when something blocks publishing, e.g. "Can't be published until parental consent is recorded." Sits next to the status, never only in a tooltip.
- **Staff fields:** Honorific (select: Ms., Mrs., Mr., Dr., Rev., Pastor, none), Name (required), Role, Gender (Female / Male / Prefer not to say), Division, "Title shown on the website" (prefilled with the derived title; editing sets the override; link "Use automatic title" clears it), Show on website (switch), Photo (4:5 crop guide) with Description.
- **Student fields:** Name (required), Gender, Role (only leadership roles, worded by gender with the hint "Worded by gender: Head girl / Head boy."), School year, Photo with Description, and the consent card.
- **Live behaviour:** changing gender re-words the role options and the preview immediately (derived, not stored). Changing honorific, name, role or override updates the preview. The second-principal warning shows under Role: "{name} is already the principal. The home page shows the first principal in the list."
- **Autosave:** every field saves into my draft on blur / change / confirm (`useAutosaveField`); footer shows the save status and a single **Done** button. No Save, no Publish button in the modal.
- **Read-only:** when `useIsReadOnly()` is true, or the person is in a previous school year, fields are read-only and Done is the only action (archive still allowed for previous-year students).
- `destroyOnHidden`, one fresh form state per open so nothing leaks between people.

## Builds on

- `apps/admin/tickets/55-people-roster`
- `packages/domain/tickets/11-people-form-options`, `05-people-labels`
- `apps/admin/tickets/14-image-field-upload`, `08-use-autosave-field`
- Precedent: `apps/admin/tickets/48-document-setup-modal` (modal at `?edit=`), `apps/admin/tickets/52-uniform-option-tiles` (`UniformOptionDialog`)

## References

- `apps/admin/src/pages/UniformsPage/UniformOptionDialog/`
- `apps/admin/src/components/DocumentSetupDialog/`, `hooks/useDocumentModalParams/`
- `apps/admin/src/components/fields/` (`TextField`, `SelectField`, `SwitchField`), `components/ImageField`
- `sunland-design-pdfs/03_admin/17_people-student-consent.pdf` (field order; page chrome replaced by the modal)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.11
