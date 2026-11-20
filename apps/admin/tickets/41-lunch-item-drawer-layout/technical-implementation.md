# Technical implementation — 41-lunch-item-drawer-layout

## 1. Compact `ImageInput`
Read `components/ImageField/` first (the controlled `ImageInput` and its preview, dropzone and alt-text form). Add a prop:
```ts
variant?: "wide" | "compact"; // default "wide": Events, Announcements and Documents are unchanged
```
`compact` layout: `flex items-start gap-3`; preview `h-[54px] w-24 rounded-md object-cover` (ratio from `ImageAspectRatio.Wide`, so the crop matches); the action buttons and the photo-description input stack to the right. Empty state: same `h-[54px]` row, dashed border, icon + "Add a photo". Keep `aspectRatio` for the crop and upload sizing; only the display changes. File separation: the compact markup goes in its own sibling component folder if `ImageInput.tsx` would otherwise hold two components.

## 2. Form field order (`LunchItemFormFields.tsx`)
- Pass `variant="compact"` to `ImageInput`.
- Order: Photo, Name, then `<div className="grid grid-cols-2 gap-4">` with Kind and Price, then Day, Special, Dietary tags, Description. The Day select moves up from the bottom.
- Special: `FormControlLabel` with `layout="horizontal"`-style row only if the shared component supports it; otherwise keep vertical. Do not hand-roll a label.

## 3. Day in the title
- `LunchItemDrawer.tsx`: `title` becomes `` `${base} · ${selectedDayLabel}` `` where `base` is the existing `newTitle` / `editTitle` and `selectedDayLabel` is the label of the option in `dayOptions` whose `value === values.weekday`.
- Add `LUNCH_ITEM_DRAWER_COPY.titleSeparator`? No: build the string in a pure `getLunchItemDrawerTitle({ isNew, dayLabel })` in a new `LunchItemDrawer.utils.ts` (types in `LunchItemDrawer.types.ts`). Copy strings stay in `.constants.ts`.
- `dayOptions` labels already come from `formatDayLabel` ("Mon 16 Nov").

## Commands
`pnpm --filter admin typecheck`, `npx eslint --fix <changed files>`, `pnpm -r lint`.
