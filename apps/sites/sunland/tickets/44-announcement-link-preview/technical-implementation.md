# Technical implementation

1. `src/types/route.ts`: add `getSocialPreview` to `RouteHandle`, and
   ```ts
   export interface SocialPreview { title: string; description: string; imageUrl: string | null }
   ```
   `DocumentHeadInput.social?: SocialPreview`, `DocumentHead.social: SocialPreview | null`.
2. `SchoolTheme.utils.ts`: `getDocumentHead` passes `social` through; `renderDocumentHead` adds, when present and with `escapeHtml`, `og:type` = `article`, `og:title`, `og:description`, `og:site_name`, and `og:image` when `imageUrl` is not null. Keep the tag names in `SchoolTheme.constants.ts`.
3. `AnnouncementDetailPage.utils.ts`: `getAnnouncementSocialPreview(data: unknown, school: School): SocialPreview | undefined`
   - title: the existing `getAnnouncementTitle`
   - description: `getPlainTextExcerpt(bodyMd)` from `@edumarketing/domain`, else `subtitle`, else the school name
   - imageUrl: `getImageUrl(imagePath)`, else `getImageUrl(school.crestPath)`, else `null`
4. `routes.tsx`: add `getSocialPreview` to the announcement detail route `handle` (type it next to `getTitle`).
5. `entry-server.tsx`: call `match.route.handle.getSocialPreview` with the loader data and school, and pass `social` to `getDocumentHead`.

The browser-side `SchoolTheme` needs no change: scrapers only read the built HTML.

`npx eslint --fix <each file>`, `pnpm --filter sunland typecheck`, `pnpm --filter sunland build`.
