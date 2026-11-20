# Technical implementation — apps/admin/35-remove-edit-lock

## 1. Create stub hook

`apps/admin/src/hooks/useIsReadOnly.ts`
```ts
// Stub: edit-lock removed. All fields are always editable.
// Kept as a no-op so field wrappers need only an import path change.
export const useIsReadOnly = (): boolean => false;
```

Add to `apps/admin/src/hooks/index.ts`:
```ts
export * from "./useIsReadOnly";
```

## 2. Update all useIsReadOnly consumers: change import path

Change `import { useIsReadOnly } from "~providers"` → `import { useIsReadOnly } from "~hooks"` in every file:

- `apps/admin/src/components/fields/TextField/TextField.tsx`
- `apps/admin/src/components/fields/TextAreaField/TextAreaField.tsx`
- `apps/admin/src/components/fields/NumberField/NumberField.tsx`
- `apps/admin/src/components/fields/SelectField/SelectField.tsx`
- `apps/admin/src/components/fields/SwitchField/SwitchField.tsx`
- `apps/admin/src/components/fields/DateField/DateField.tsx`
- `apps/admin/src/components/fields/DateTimeField/DateTimeField.tsx`
- `apps/admin/src/components/fields/TimeField/TimeField.tsx`
- `apps/admin/src/components/fields/MarkdownField/MarkdownField.tsx`
- `apps/admin/src/components/ImageField/ImageField.tsx`
- `apps/admin/src/components/FileField/FileField.tsx`
- `apps/admin/src/pages/TermsPage/TermsPage.tsx`
- `apps/admin/src/pages/TermsPage/TermRow/TermRow.tsx`
- `apps/admin/src/pages/AnnouncementEditPage/AnnouncementCard/AnnouncementCard.tsx`
- `apps/admin/src/pages/AnnouncementEditPage/AttachmentPicker/AttachmentPicker.tsx`
- `apps/admin/src/pages/EventEditPage/DateTimeCard/DateTimeCard.tsx`

## 3. Remove EditLockProvider from the providers barrel and SchoolRoute

`apps/admin/src/providers/index.ts`: remove line `export * from "./EditLockProvider"`.

`apps/admin/src/routes/SchoolRoute/SchoolRoute.tsx`:
- Remove import of `EditLockProvider` from `~providers`.
- Unwrap `<EditLockProvider>`: change `<EditLockProvider><AppShell>...</AppShell></EditLockProvider>` → `<AppShell>...</AppShell>`.

## 4. Remove LockIndicator from TopBar

`apps/admin/src/components/AppShell/TopBar/TopBar.tsx`:
- Remove `import { LockIndicator } from "./LockIndicator"`.
- Remove `<LockIndicator />` from JSX.

## 5. Remove LostLockModal from AppShell

`apps/admin/src/components/AppShell/AppShell.tsx`:
- Remove `import { LostLockModal } from "~components/LostLockModal"`.
- Remove `<LostLockModal />` from JSX.

## 6. Update components barrel

`apps/admin/src/components/index.ts`: remove lines:
- `export * from "./LostLockModal";`
- `export * from "./TakeOverModal";`

## 7. Update LockBanner barrel (keep the generic alert, drop the dead banners)

`apps/admin/src/components/LockBanner/index.ts`:
```ts
export * from "./LockBanner";
export * from "./LockBanner.constants";
export * from "./LockBanner.types";
// LockBanner.utils.ts, MineLockBanner, OtherLockBanner — deleted
```

## 8. Remove lock functions from drafts service

`apps/admin/src/services/drafts/drafts.constants.ts`:
- Remove from `DraftRpc` enum: `GetLockStatus`, `AcquireLock`, `ReleaseLock`, `TakeOverLock`.
- Remove from `DRAFT_QUERY_KEYS`: the `lock` entry.

`apps/admin/src/services/drafts/drafts.ts`:
- Remove imports of lock types (`LockStatus`).
- Remove functions: `getLockStatus`, `acquireLock`, `releaseLock`, `takeOverLock`.

`apps/admin/src/services/drafts/drafts.types.ts`:
- Remove: `LockLostReason` enum, `LockStatus` interface.

## 9. Add constraint message for new event link URL

`apps/admin/src/services/drafts/drafts.constants.ts`: add to `CONSTRAINT_MESSAGES`:
```ts
events_link_url_check: "The link must start with http:// or https://.",
```

## 10. Delete directories and files

```
rm -rf apps/admin/src/providers/EditLockProvider/
rm -rf apps/admin/src/components/AppShell/TopBar/LockIndicator/
rm -rf apps/admin/src/components/LostLockModal/
rm -rf apps/admin/src/components/TakeOverModal/
rm -rf apps/admin/src/components/LockBanner/MineLockBanner/
rm -rf apps/admin/src/components/LockBanner/OtherLockBanner/
rm    apps/admin/src/components/LockBanner/LockBanner.utils.ts
```
