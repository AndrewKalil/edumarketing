# Admin 77 — Technical implementation

## Data
- `services/schools/schools.ts`: add `crest:media!crest_media_id(path)` inside the `school_branding(...)` select. The foreign key is named because the table has two links to `media`.
- `schools.types.ts` / `schools.utils.ts`: `SchoolBranding.crestPath: string | null`.
- The URL comes from the existing public URL helper in `services/media`, images bucket.
- This is the published logo. No migration.

## Left menu (`SidebarHeader`)
- `useSidebarHeader` also returns `crestUrl` for the school in the address.
- With a logo: the image alone, nothing behind it (`object-contain`, empty `alt`; the name is beside it). Owner decision: no white square. A dark logo with a clear background will be faint on the sidebar.
- Without one, or if the image fails to load: today's initial.

## Browser tab
- New hook `hooks/useSchoolFavicon`, called once where the school theme is applied (`SchoolThemeProvider`): creates or updates `link[rel="icon"]` with the logo.
- Leaving a school, or a school without a logo: the icon is reset to empty (`data:,`).

## Gates
`pnpm -r typecheck && pnpm -r lint`
