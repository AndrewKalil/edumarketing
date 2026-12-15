# Technical implementation (paths under `apps/admin/src/`)

## 1. Dialog
New sibling folder `components/DocumentUploadPanel/PhotoOrderDialog/` (`PhotoOrderDialog.tsx`, `.hooks.ts`, `.types.ts`, `.constants.ts`, `.module.scss`, `index.ts`).

```ts
export interface PhotoOrderDialogProps {
  isOpen: boolean;
  pdfName: string | null;           // shown as the fixed first row
  photos: File[];                   // in current order
  onConfirm: (photos: File[]) => void;   // the photos in the chosen order
  onCancel: () => void;
}
```
- `PhotoOrderDialog.hooks.ts`: `usePhotoOrder(photos)` holds the working order and the removed files; `onMoveHandler(index, direction)`, `onRemoveHandler(index)`, `onReorderHandler(fromIndex, toIndex)`; builds preview URLs with `URL.createObjectURL` and revokes them in the effect cleanup.
- Use `DragSortCardList` if it supports a custom card and gives the new order; if not, use antd `Button` up/down arrows only and say so in the QA notes. No drag library is added.
- Disabled confirm when the minimum is not met (see end state); a short note says why.
- antd `Modal` with `destroyOnHidden`. Copy in `.constants.ts`: title "Put the pages in order", pdf row "Your PDF's pages", confirm "Combine and upload", cancel "Cancel".
- Colours and radii from theme tokens only; the admin dialog standard (24px radius, 22px title) applies.

## 2. Drop flow (`DocumentUploadPanel.hooks.ts`)
Split `addFiles` at the point ticket 100 calls `combineDocuments`:
- Validation, storage and count checks run first, as now.
- If the drop would be combined (same test `combineDocuments` uses; export it as `willCombine(files)` from the util module), store `pendingFiles` in state and open the dialog instead of merging.
- `onConfirm(photos)` continues with `[pdf?, ...photos]` through the existing merge → enqueue → `onDropped` path. `onCancel` clears `pendingFiles`.
- The hook returns `pendingFiles`, `onConfirmOrderHandler`, `onCancelOrderHandler`; `DocumentUploadPanel.tsx` renders the dialog.

## Not changed
`combineDocuments`, backend, the site.

```
pnpm --filter admin typecheck
npx eslint --fix <each changed file>
```
At most 15 files per commit.

## As built
- Drag comes from `DragSortCardList` (pointer only, plus its own remove button); keyboard users get the up/down buttons from `PhotoOrderCard`.
- The dialog is mounted only while a drop is pending (`pending` in `useDocumentUpload`), so its order state starts fresh each time. Previews are created and released per `PhotoOrderCard`.
- `addFiles` is split into `checkFiles` and `createDocuments`; several PDFs with photos skip the dialog and get the merge's own refusal.
- Typecheck and eslint pass. Not run in a browser yet.

## Revised (merge only for a Uniform guide)
- Dialog props are now `onCombine(photos)`, `onKeepSeparate(photos)`, `onCancel`. `createDocuments({ files, isMerge })` merges only when `isMerge` and then sets `type` to `DocumentType.UniformGuide`.
- The dialog opens only when `presetType` is undefined, `willCombineFiles(files)` and there is at most one PDF.
- Staff guide and drop hint updated: "Photos dropped together become one PDF" is gone.
