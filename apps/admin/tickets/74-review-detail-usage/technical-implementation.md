# Technical implementation

## `hooks/useDetailUsage/`
```typescript
// For each detail, how many list items link to it, by list, with the reviewed draft applied.
export const useDetailUsage = (changes: DraftChange[], isEnabled: boolean): Record<SchoolDetailKey, DetailUsage[]>;
// DetailUsage = { listLabel: string; count: number }
```
- `useDetailUsage.constants.ts`: one source per list: table name, list label (the card title in the admin), query key, query function, text columns. Nine tables: `payment_methods`, `admission_steps`, `admission_dates`, `fees`, `required_documents`, `about_reasons`, `history_items`, `principles`, `timetable_slots`.
- Rows: live rows from the existing services, then `applyDraftChanges` with the changes of the draft under review (not my overlay, so an approver sees the submitter's draft). Archived and deleted rows do not count. A row counts once per detail.
- Queries run only when `isEnabled`: the draft changes a detail.

## Review page
- `useReviewPage`: compute usage and add `detailUsage` to `ChangeRowShared`.
- `ChangeRow`: for `school_profiles` changes of the four fields, render the note under the values. Wording in `ChangeRow.constants.ts`; the formatting function in `ChangeRow.utils.ts`.

## Checks
`pnpm --filter admin typecheck`; `npx eslint --fix` on touched files.
