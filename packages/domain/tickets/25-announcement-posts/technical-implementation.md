# Technical implementation

New module `packages/domain/src/announcements/` (barrel `index.ts`, re-exported from `src/index.ts`):

- `announcements.constants.ts`: `export const ANNOUNCEMENT_HERO_LIMIT = 6;`
- `announcements.types.ts`: `enum AnnouncementPostKind { PhotoOnly = "photo-only", TextOnly = "text-only", TextAndPhoto = "text-and-photo" }`; `interface AnnouncementPostFields { title?: string | null; bodyMd?: string | null; imageMediaId?: string | null }` (site passes `imagePath` instead: accept `hasImage: boolean` via a second helper arg, see below); `interface HeroAnnouncementFields extends AnnouncementVisibilityFields, AnnouncementSortFields {}`.
- `announcements.ts`:
  - `hasText(value?: string | null): boolean` (trimmed non-empty), in `announcements.utils.ts`.
  - `isAnnouncementPostValid(fields, hasImage)`: `hasText(title) || hasText(bodyMd) || hasImage`.
  - `getAnnouncementPostKind(fields, hasImage)`: text and image → `TextAndPhoto`; image only → `PhotoOnly`; else `TextOnly`.
  - `getHeroAnnouncements<T extends HeroAnnouncementFields>(posts: T[], context: VisibilityContext): T[]`: filter with `isAnnouncementVisible`, sort with the existing announcement sort helper, `slice(0, ANNOUNCEMENT_HERO_LIMIT)`.
- Edit `packages/domain/src/visibility/` only if the existing sort helper does not already sort pinned-first-then-newest; otherwise reuse it.
- Update any domain type that declares announcement `title`/`bodyMd` as `string`.

Run `pnpm --filter @edumarketing/domain typecheck` and `pnpm -r typecheck` (apps consume these types).
