# Ticket 18 — Technical implementation

## Data and autosave modes
Tables `lunch_weeks`, `lunch_days`, `lunch_items`. Autosave modes (via the existing field wrappers in `components/fields/`):
- item: `name` [blur], `kind` [change], `description` [blur], `price` [blur], `is_special` [change], `dietary_tags` [change], `image_media_id` [change, after the upload + alt-text flow], `day_id` ("Move to day") [change]
- day: `is_no_lunch` [change], `note` [blur]
- week: `title` [blur], `notes_md` [blur]
- reorder items within a day [drop] via `useAutosaveList().reorder({ tableName, orderedIds, currentRows })`
Pass `inputId` per item/day so ids stay unique when the same column appears many times (see `TermRow`).

## Service `src/services/lunch/`
- `lunch.constants.ts`: `LUNCH_WEEKS_TABLE`, `LUNCH_DAYS_TABLE`, `LUNCH_ITEMS_TABLE`, `LUNCH_QUERY_KEYS` (`all`, `weeks(schoolId)`, `week(schoolId, monday)`), field enums (`LunchWeekField`, `LunchDayField`, `LunchItemField`, snake_case).
- `lunch.ts` (reads via `executeQuery`; RPCs via `supabase.rpc` + `toDraftRpcError`, as in `services/drafts/drafts.ts`):
  - `getLunchWeeks(schoolId): Promise<LunchWeek[]>`, `getLunchDays(schoolId, weekIds)`, `getLunchItems(schoolId, dayIds)`
  - `copyLunchWeek(options: { sourceWeekId; targetMonday })` → `copy_lunch_week_to_draft`, returns the new week id
  - `repeatLunchWeek(options: { sourceWeekId; until })` → `repeat_lunch_week_to_draft`, returns `{ created: string[]; skipped: string[] }`
  - `createWeekWithFirstEdit(options: { schoolId; monday; firstItem?: { name } ; noLunchWeekday?: number })` builds one `recordChanges` batch: new week uuid, five day uuids (`crypto.randomUUID()`), the five `create` day rows (the chosen weekday with `is_no_lunch: true` when given), and the first `lunch_items` create when given. Called only when the week has no rows yet; otherwise the normal `createRow` path is used.
- Types in `lunch.types.ts` reuse `LunchWeek`, `LunchDay`, `LunchItem` from `@edumarketing/domain`; add `CopyLunchWeekOptions`, `RepeatLunchWeekOptions`, `RepeatLunchWeekResult`.

## Overlay hook `src/hooks/useLunchWeekOverlay/`
Modelled on `hooks/useEventOverlay`: `useQuery` for the live rows, then `useOverlayRows<T>({ liveRows, tableName, keyField: "id" })` three times (weeks, days, items). Given the selected Monday it returns `{ week, days: [{ day, items }], hasPendingChanges, isNew }`, items sorted by `sortOrder`, days by `weekday`, plus `weekStarts` (all known Mondays, live + pending) for the "previous/next week exists" checks and the dashboard.

## Page `src/pages/LunchPage/`
- Uses `BoardPage` (it already pushes `actions` to the topbar) with `useSetPageTitle("Lunch menus")` and `useSetTitleBadge` (`Draft` / `Published` / `Not ready`).
- Selected week comes from the URL: `?week=2026-11-16`. A Monday with no rows is simply the empty view: there is no local store of "visited empty weeks" and nothing is written until the first edit; non-Monday values snap to that week's Monday (`getMondayOfWeek`); missing → the current week in the school's timezone (`getSchoolToday`).
- `LunchPage.hooks.ts`: selected week, `selectedItemId` state, `onSelectItemHandler`, `onCopyLastWeekHandler`, `onCopyNextWeekHandler`, `onStartBlankHandler`, repeat-modal open/close, and the topbar element built with `createElement` inside `useMemo` (deps are stable `useCallback` handlers so the topbar context does not loop; see the earlier `PageTitleContext` loop fix).
- Types in `LunchPage.types.ts`, copy/labels/tooltip strings in `LunchPage.constants.ts` (no raw strings in JSX logic).

### `LunchTopBarActions/`
Props `{ weekLabel, onPrev, onNext, onToday, onWeekSelect, canCopyLast, onCopyLast, onCopyNext, onRepeat, isEmptyWeek }`. Today / ◀ / ▶ as in `CalendarTopBarActions`; antd `DatePicker picker="week"` for the picker; then `Button type="text"` icon buttons in `Tooltip`s: `Copy` (Copy last week, only when the week is empty), `CopyPlus` (Copy to next week, hidden when the week is empty), `Repeat` (Repeat until…, hidden when the week is empty). Never grouped in a menu.

### `WeekDetails/`
Rendered only once the week exists. `CardSection` "Week details" (collapsed by default) with `TextField` title and `TextAreaField` notes for parents; label-on-top; `gap-5`.

### `LunchBoard/`
Responsive grid: `grid-cols-1` on mobile (today first), five columns from `lg`. Renders the Thursday-or-later banner when next week is missing (using `weekStarts` and the school-timezone date), the holiday hints (`getHolidayHints(events, weekStart)` maps `holiday` events to weekdays) and the five `LunchDay`s. The panel sits in a sibling column (`LunchItemPanel`), sticky under the topbar (`top: var(--topbar-height)`).

### `LunchDay/`
Header: weekday + date (`getLunchDayDate`), "Today" marker, `SwitchField` "No lunch". If `is_no_lunch`: `TextField` note. Else: items in `components/SortableList` (`renderItem` → `LunchItemCard`, `getHandleLabel`, `onReorder`), the "Menu to be confirmed" hint when `getLunchDayStatus` is `ToBeConfirmed`, and the inline add input.

### `LunchItemCard/`
16:9 photo area (`image_media_id` resolved to a URL the same way `PhotoCard` does; plain placeholder + "Add photo" when null), name, `${LUNCH_ITEM_KIND_LABELS[kind]} · ${price}` in `text-sm text-[color:var(--color-muted)]`, "Special" text label. `aria-pressed` + a ring using `var(--color-primary)` when selected. No hex literals, no per-kind colours.

### `LunchItemPanel/`
`CardSection` column: `ImageField` (`aspectRatio` Wide, `allowDecorative` off so alt text is required), `TextField` name, `SelectField` kind (options from `LUNCH_ITEM_KIND_LABELS`), `NumberField` price, `SwitchField` special, dietary tags (`Select mode="tags"` via shared `Select`), `TextAreaField` description, `SelectField` "Move to day", and a Delete icon button (`deleteRow({ tableName, rowId })`, `Trash2`, in a `Tooltip`). On mobile the same content is rendered inside an antd `Drawer` (focus trap and Esc come from antd, as in `MobileDrawer`). Empty state when nothing is selected: "Select an item to edit it."

### `LunchEmptyWeek/`
One action: "Copy last week" (disabled with the reason when there is no previous week), plus a line "Or add the first item below." The day columns are visible and editable in this state; the first add or No-lunch toggle calls `createWeekWithFirstEdit`.

### `RepeatWeekModal/`
antd `Modal` (`destroyOnHidden`): "Repeat until" `DatePicker` (disabled on or before the current week, past `LUNCH_REPEAT_MAX_WEEKS`), list of `getRepeatTargetMondays` with existing ones marked "Skipped (already has a menu)", confirm calls `repeatLunchWeek`, then `message.success("Created N weeks, skipped M")`, then invalidate draft data (`useInvalidateDraftData`).

### Errors
Database errors surface on the review screen (existing summary). The copy/repeat RPC messages ("A menu already exists for that week", max weeks, Monday) are shown with `message.error(error.message)`.

## Dashboard
In `pages/DashboardPage/NeedsAttention/*` compute `isNextLunchWeekMissing` from `weekStarts` and `LUNCH_REMINDER_FIRST_WEEKDAY` (already declared) instead of `null`.

## Styling rules (project)
`CardSection`, label-on-top fields (`FormControlLabel`), sentence case, tokens only (`var(--color-*)`), no decorative shadows or gradients, no colour per item kind.

## Tests
Paused project-wide: write none.
