# Technical implementation

- `DivisionsSection.constants.ts` `DIVISION_DIALOG_COPY`: `previewLabel` "Photo for this division", `previewTitle` "Photo for this division", `usesLeaderPhoto` becomes `noPhotoHint` "Shown next to this division on the Academics page.", `useLeaderPhoto` becomes `removePhoto` "Remove photo". Drop `previewEmptyName`.
- `DivisionPreview.tsx`: aspect ratio Wide, no leader avatar fallback, no leader name or title lines; keep alt text field when a photo is set.
- `DivisionPreview.hooks.ts`: `onUseLeaderPhotoHandler` becomes `onRemovePhotoHandler`.
- `DivisionsSection.utils.ts`: `photoMediaId` is the leader's photo only (was division override, else leader). The chart and list avatars are a leadership board, so they show the leader's round photo.
