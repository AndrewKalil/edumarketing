# Technical implementation — 39-lunch-item-drawer

## 1. Layout
- `LunchPage.tsx`: remove the two-column grid; board is one full-width column.
- `LunchBoard.tsx`: `grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5`.
- Delete `LunchAddItem/`, `LunchItemPanelBody/`, `LunchItemPanel/`. Add `LunchItemDrawer/`.

## 2. Drawer state (`LunchPage.hooks.ts`)
`selectedItemId` becomes `drawer: LunchDrawerState | null`:
```ts
type LunchDrawerState = { mode: "create"; weekday: number } | { mode: "edit"; itemId: string };
```
Handlers: `onOpenCreateHandler(weekday)`, `onSelectItemHandler(itemId)`, `onCloseDrawerHandler`, `onSaveItemHandler(values)`, `onDeleteItemHandler(itemId)` (existing logic kept).

## 3. Drawer (`LunchItemDrawer/`)
antd `Drawer`, `placement="right"`, `mask={false}`, width 28rem (100% on mobile). Top offset `var(--topbar-height)`, height `calc(100vh - var(--topbar-height))`. Header = title + close. Footer: `PopConfirmButton` Delete (edit mode) left; Cancel + Save right. Dirty close asks "Discard changes?".

`LunchItemDrawer.hooks.ts`: `useFormik` (`enableReinitialize`), yup schema in `.constants.ts` (name required), `LUNCH_ITEM_INITIAL_VALUES`.

Save:
- edit: `commitAll` with one `AutosaveFieldChange` per field (`effectiveValue` = current item value). Changed `dayId` also sets `sortOrder` via `getNextSortOrder`.
- create, week exists: `createRow({ tableName: LUNCH_ITEMS_TABLE, initialValues })`.
- create, no week: `buildLunchWeekCreation({ monday, firstItem: <all values> })` then `enqueue({ changes, isBatch: true })`.

## 4. Controlled image input
Split `components/ImageField`: new controlled `ImageInput` (`value`, `onChange(mediaId | null)`) containing the dropzone/preview/alt-form flow; `ImageField` keeps autosave and wraps it.

## 5. Day card
`LunchDay.tsx`: header row = date + `Plus` icon button (Tooltip "Add item") on the right. Hidden when No lunch is on. Remove `LunchAddItem`.

## 6. Borderless items
`SortableItem`: `variant?: "bordered" | "plain"` (default bordered; TermsList unchanged). `LunchItemList` uses `plain`. `LunchItemCard`: `group relative`, hover trash `PopConfirmButton` (stopPropagation); `onDelete` threaded LunchBoard → LunchDay → LunchItemList → LunchItemCard.

## 7. Banner
`theme-defaults.scss`: `--color-warning: #d46b08`, `--color-warning-bg: #fff7e6`, `--color-warning-border: #ffa940`. `NextWeekBanner`: warning tokens, `AlertTriangle` icon, bold message + muted subline, antd `Button color="orange" variant="solid"` with `Copy` icon.

## 8. Docs
`CLAUDE.md` "No Save buttons" bullet: add exception for explicit-Save drawers (Lunch item drawer, ticket 39).

## Commands
`pnpm --filter admin typecheck`, `npx eslint --fix <files>`, `pnpm -r lint`.
