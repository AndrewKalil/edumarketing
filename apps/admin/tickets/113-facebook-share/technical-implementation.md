# Technical implementation

## 1. Public address of the school
The admin serves every school, so the link must not rely on `VITE_WEB_URL` alone.

`apps/admin/src/services/schools/`:
- `schools.ts`: add `school_domains(hostname, is_primary)` to `SCHOOL_COLUMNS`.
- `schools.types.ts`: `School.primaryHostname: string | null`; `SchoolRow.school_domains: { hostname: string; is_primary: boolean }[]`.
- `schools.utils.ts`: `toSchool` sets `primaryHostname` from the row with `is_primary`, else `null`.

## 2. Hook
`apps/admin/src/hooks/useFacebookShare/` (`useFacebookShare.ts`, `.constants.ts`, `.types.ts`, `index.ts`; export from `~hooks`).

```ts
useFacebookShare(options: { slug: string; status: AnnouncementDisplayStatus }): {
  isShareable: boolean;          // status === AnnouncementDisplayStatus.Live
  onShareHandler: () => void;
}
```
- Base URL: `https://${school.primaryHostname}`, else `WEB_URL` (school from `useCurrentSchool`).
- Post address: `<base>/announcements/<slug>`.
- Sharer: `https://www.facebook.com/sharer/sharer.php?u=<encoded address>`.
- **Do not pass `noopener` in the `window.open` features.** With it `window.open` always returns `null`, so the old code reported "blocked" every time. Open with `"width=600,height=500"`, then set `popup.opener = null`.
- Blocked (`null`): `Modal.confirm` with the message, a **Copy link** button and **Close** (`navigator.clipboard.writeText`), then `message.success("Link copied.")`.

## 3. Button
`apps/admin/src/components/FacebookShareButton/` (`.tsx`, `.constants.ts`, `.types.ts`, `index.ts`; export from `~components`).

Props: `{ slug: string; status: AnnouncementDisplayStatus }`. A `Tooltip` around `Button type="text"` with a lucide `Share2` icon and `aria-label="Share to Facebook"`. When disabled, wrap the button in `<span>` so the tooltip still shows.

Copy: tooltip "Share to Facebook"; disabled "Publish first to share it."; blocked "Your browser blocked the Facebook window. Copy the link and share it yourself."

## 4. Place it
- `PostCard.tsx`: pass `slug` to `PostCardHeader`; `PostCardHeader.tsx` renders the button first in the tools group (add `slug` to `PostCardHeader.types.ts`).
- `ComposerActions.tsx`: render it before Archive. Pass the entry's `status` and `slug` from `AnnouncementComposer.tsx`.

## Environment
Check that `VITE_WEB_URL` in each Cloudflare admin build is the public site, not localhost (`apps/admin/.env.staging` currently says `http://localhost:3000`).

## Commands
`npx eslint --fix <each file>`, `pnpm --filter admin typecheck`.
