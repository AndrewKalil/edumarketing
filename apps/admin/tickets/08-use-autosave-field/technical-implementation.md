# Ticket 08 — Technical implementation

## Service (`~services/drafts/drafts.ts`)
```ts
export const recordChange = (input: RecordChangeInput) =>
  executeQuery<string | null>(supabase.rpc("record_change", {
    p_school: input.schoolId, p_op: input.op, p_table: input.tableName, p_row_id: input.rowId,
    p_field: input.field ?? null, p_value: input.value ?? null }));
export const recordChanges = (input: RecordChangesInput) =>
  executeQuery<string[]>(supabase.rpc("record_changes", { p_school: input.schoolId, p_changes: input.changes }));
```
Values are sent in the database's snake_case jsonb shape (`preparePayload`); the overlay maps them back to camelCase (domain ticket 07).

## DraftProvider
Holds: the current draft (or none), its pending changes (react-query, key `DRAFT_QUERY_KEYS.current(schoolId)`), the overlay selector `useOverlayRows(tableName, liveRows)`, and the save-status store. Memoized context value; `invalidateQueries` after each successful change so the "Review changes (N)" count and overlays refresh. Subscribes to nothing in realtime; a 30-second refetch + refetch on window focus is enough.

## `useAutosaveField`
```ts
export const useAutosaveField = <TValue,>(options: UseAutosaveFieldOptions<TValue>) => {
  const { tableName, rowId, field, effectiveValue, mode, validate, toJson = identity } = options;
  const [localValue, setLocalValue] = useState(effectiveValue);
  const { enqueue } = useSaveQueue();                       // serial per (table,row,field), offline-aware
  useEffect(() => setLocalValue(effectiveValue), [effectiveValue]);   // server round trip wins

  const commit = useCallback((value: TValue) => {
    const error = validate?.(value);
    if (error) { setFieldError(error); return; }
    if (isEqual(value, effectiveValue)) return;
    enqueue({ tableName, rowId, field, value: toJson(value) });
  }, [...]);

  const onChangeHandler = useCallback((event: ChangeEventLike<TValue>) => {
    setLocalValue(event.target.value);
    if (mode === AutosaveMode.Change) commit(event.target.value);
  }, [mode, commit]);
  const onBlurHandler = useCallback(() => { if (mode === AutosaveMode.Blur) commit(localValue); }, [mode, commit, localValue]);
  return { value: localValue, error, onChange: onChangeHandler, onBlur: onBlurHandler };
};
```
Return shape matches the shared inputs' contract so a screen writes `<Input name="title" {...titleField} />` (the `FormControlLabel` wraps it). No `useFormik` is needed for autosave screens; forms that still use formik (modals with confirm mode) call `commitAll(values)` from `useAutosaveList` in `onSubmit`.

## Save queue (`useSaveQueue`, `SaveQueue.ts` + `.types.ts`)
- Map of `(table,row,field)` → promise chain; latest value wins when several are queued before the first finishes (coalesce)
- States update the status store: `saving` while any in flight, `saved` on drain, `error` after 3 failed retries (exponential backoff 1s/3s/9s), `offline` when `navigator.onLine === false`
- Persists the pending list to `localStorage` (try/catch); on boot, replays after confirming the draft/lock still belongs to the user

## Error handling (`mapDraftError`)
| Server code | UI |
|---|---|
| `LOCKED` (P0001) | open the lock banner state (ticket 09), revert field, keep the typed text in the field as unsaved until the lock frees |
| `FORBIDDEN` (42501) | catalogued "You no longer have access to …" toast; revert |
| cast failure (22P02/22007) | inline field error from copy constants |
| network | queue + offline |
| other | status `error` with Retry |

## Reorder (`drop`)
`useAutosaveList.reorder(tableName, orderedIds)` computes the minimal set of `sort_order` updates (only rows whose position changed) and sends one `record_changes` batch (all-or-nothing).

## Rows
`useAutosaveRow().createRow(tableName, initialValues)` creates a uuid in the browser (`crypto.randomUUID()`), records `create`, and returns the id; `archiveRow`, `restoreRow`, `deleteRow` record the matching ops. Child rows pass their parent id inside `initialValues`.

## Tests
- Blur with a changed value records once; unchanged records nothing; `change` mode records immediately
- Two quick edits to one field coalesce to the latest value and arrive in order
- `LOCKED` reverts and surfaces the lock state; `FORBIDDEN` shows the access message
- Offline: edits queue, status shows Offline, replay on reconnect in order; page reload replays from `localStorage`
- Reorder sends only changed positions, in one batch
- `createRow` returns a uuid and the new row appears via overlay before publish
- Validation: invalid date shows an inline error and nothing is sent; incomplete required fields do NOT block saving
- Save-status transitions; a failing save shows Retry and succeeds on retry
