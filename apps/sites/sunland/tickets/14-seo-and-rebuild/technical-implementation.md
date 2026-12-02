# Sunland site 14 — Technical implementation

## Routes
```ts
export const routes: RouteRecord[] = [
  { path: "/", Component: HomePage, loader: homeLoader, entry: "src/pages/HomePage/HomePage.tsx" },
  { path: "/about", Component: AboutPage, loader: aboutLoader },
  // academics, admissions, athletics, calendar, resources, contact
  { path: "/announcements", Component: AnnouncementsPage, loader: announcementsLoader },
  { path: "/announcements/:slug", Component: AnnouncementDetailPage, loader: announcementLoader,
    getStaticPaths: async () => (await getAnnouncementSlugs(SCHOOL_SLUG)).map((slug) => `/announcements/${slug}`) },
  { path: "*", Component: NotFoundPage },
];
```
Route paths come from `AppRoute` enum in `~constants/routes.ts`.

## PageHead
`<PageHead title description path image? />` builds `<title>`, meta description (from the page head body, trimmed to 160 plain-text chars), canonical (`SITE_URL + path`), `og:*`, `twitter:card`. Default share image: `school.shareImagePath`; fallback the crest.

## Sitemap and robots
`scripts/generate-sitemap.ts` runs after build: lists the static routes and announcement slugs with `lastmod` = latest `site_versions.published_at`. `robots.txt`: `Sitemap:` line, no `Disallow` (admin lives on another host).

## JSON-LD (Home)
`School` object: name, address (parsed lines), telephone, url, logo; omitted fields when data is missing; confirm placeholders are not emitted (skip any value wrapped in `[...]`).

## Announcement link previews
`functions/announcements/[slug].ts` fetches the announcement from `public_api` with the anon key and rewrites `<title>` and the `og:*` tags of the shell with `HTMLRewriter`, with `Cache-Control: public, max-age=300`. An unknown or expired slug returns the shell with status 404. It shares `getPlainTextExcerpt` from `packages/domain`.
