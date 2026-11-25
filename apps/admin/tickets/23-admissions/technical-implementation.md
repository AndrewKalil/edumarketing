# Ticket 23 — Technical implementation

- Services: `services/admissions/` with one table constant, query-key object, field enum and `get*` function per table (`admission_steps`, `admission_dates`, `fees`, `required_documents`), same shape as `services/honours`. Types are the domain types.
- `useAdmissionsPage`: four `useQuery` calls, each wrapped in `useOverlayRows`, sorted by `sortOrder`, archived rows hidden; computes total and "needs confirming" counts.
- `AdmissionsPage.constants.ts`: card definitions (`RepeaterColumn[]`, copy). The page file composes `BoardPage`, the info strip, the five cards and the document dialogs.
- Title badges via `useSetTitleBadge`.
- Route: lazy `AdmissionsPage` in `AppRoutes.tsx` inside `RequireScreen section={SectionKey.Admissions}`; remove the placeholder.
- Typecheck: `pnpm --filter admin typecheck`; lint `npx eslint --fix` on touched files.

Tests are paused project-wide.
