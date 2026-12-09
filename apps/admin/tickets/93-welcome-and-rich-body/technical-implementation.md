# Technical implementation

1. `pnpm db:types` first (needs backend 56).
2. `services/announcements/announcements.constants.ts`: add `Subtitle = "subtitle"` and `IsWelcome = "is_welcome"` to `AnnouncementField`. Update `announcements.types.ts` from the generated types.
3. `drafts.constants.ts` `CONSTRAINT_MESSAGES`: `announcements_subtitle_not_blank`: "Add a subtitle or leave it empty."
4. `ComposerFields.tsx`: add `TextField` for Subtitle (`effectiveValue={subtitle === "" ? null : subtitle}`, copy in `ComposerFields.constants.ts`); replace the body `TextAreaField` with `MarkdownField` (same props, `rows={COMPOSER_BODY_ROWS}`).
5. New hook `apps/admin/src/hooks/useWelcomeAnnouncement/`:
   - input `{ announcementId, isWelcome }`; reads the current welcome post from `useAnnouncementOverlay`.
   - set: one atomic draft batch (same writer as ticket 39): `is_welcome = false` on the old one, `true` on this one. Clear: single update.
   - returns `onToggleWelcomeHandler` (memoised) and `replacedTitle`.
6. `ComposerAddBar`: add the Welcome button using the hook. `ComposerSchedule` (or the add bar) shows the "replaces" note from `replacedTitle`. Leave all `isPinned` / `hasOtherLivePinned` code as is.
7. List: new `WelcomeButton` sibling folder in `pages/AnnouncementsPage/PostCard/` plus a "Home welcome" chip in `PostCardHeader`.
8. `PostPreview`: new `PostPreviewWelcome` sibling folder with the welcome layout from theme tokens only (no hex). Add `Welcome` to the preview mode enum; hide the option unless `isWelcome`.
9. `PostPreviewFeed`: render `subtitle` under the title.
10. `npx eslint --fix` on touched files, `pnpm --filter admin typecheck`, check at 390px.
