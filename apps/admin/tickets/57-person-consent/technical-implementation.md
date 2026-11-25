# Admin ticket 57 — Technical implementation

## Files (under `apps/admin/src/pages/PeoplePage/PersonDialog/`)

| File | Content |
|---|---|
| `ConsentCard/ConsentCard.tsx` | Card with checkbox, note field, help text, recorded-by line. Uses `CardSection` with an amber border modifier while missing (token `var(--color-warning)` or the existing warning token; no hex) |
| `ConsentCard/ConsentCard.hooks.ts` | `useConsentCard(person)`: `isRecorded`, `onToggleConsentHandler(checked)`, confirm state for remove |
| `ConsentCard/ConsentCard.constants.ts` | Copy: `title`, `checkboxLabel`, `noteLabel`, `notePlaceholder`, `help`, `recorded(date, name)`, `reason = "Can't be published until parental consent is recorded."` (single constant, reused by header reason line and Review) |
| `RemoveConsentConfirm/` | antd `Modal` confirm: title "Remove consent?", body "This student will be taken off the website immediately.", buttons "Remove consent" (danger) and "Keep consent" |

Checkbox is a shared-components `Switch`? No: the spec and PDF use a checkbox. Use antd `Checkbox` bound through a small wrapper that writes via `useAutosaveField` on `PersonField.ConsentRecordedAt` (mode change). Checkbox is not in shared-components; antd directly is allowed. The note is a `TextField` (`PersonField.ConsentNote`, blur).

## Service: `apps/admin/src/services/people/`

Add `removeConsentAndArchive(options: { personId; schoolId })` in a hook (`hooks/usePersonConsent/`), not in the service file: it records two draft changes in **one batch** through the existing batch recorder in `useDraftActions` / `record_change` batch API (the same batch API the Lunch item drawer uses for its atomic save). Order in the batch: set `consent_recorded_at = null`, then archive. If the batch API rejects, show `message.error(error.message)`.

`isLivePerson(person)`: true when the live (non-overlay) row exists and is not archived. If it is not live, the unticking path skips the dialog and the archive.

## Review screen

`apps/admin/src/pages/ReviewPage`: the existing change-row validation already surfaces publish errors. Add a person validation rule: a pending student create/update whose effective `consentRecordedAt` is null and that is not archived is **blocked** with `PERSON_CONSENT_REASON` from the constants above. The Review row gets a link "Record consent" to `/people?edit=<id>&focus=consent`. Mirror (do not re-implement) the database rule; the database remains the source of truth and its constraint error is mapped to the same text.

Check the Review ticket's blocking mechanism (`ChangeRow` / `ChangeRowActions`) before adding the rule, and reuse it; do not add a parallel check.

## Dashboard

`NeedsAttention` already counts students needing consent. Point its item at `generatePath` with the Students tab and `consent=missing`. If the count helper does not yet read from the people service, read from `getPeople` + overlay through the same query the roster uses (shared query key, so no second request).

## Rules

- Never a file upload for consent (QA checks for this).
- `consent_recorded_by` is set by the database trigger; the client never sends it.
- Reason text is one constant, reused by the modal header, the roster, Review and the database-error mapper.

## Commands

`pnpm -r typecheck`, `npx eslint --fix <each changed file>`, zero warnings. No tests (paused).
