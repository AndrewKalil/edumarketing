# Sunland site 01 — Technical implementation

## Files
- `src/services/<entity>/{<entity>.ts,<entity>.types.ts,<entity>.constants.ts,index.ts}` for `school`, `announcements`, `events`, `people`
- `src/services/media/` with `getImageUrl` and `getImageSrcSet` (uses `getResponsiveVariantPath`)
- `src/providers/SchoolProvider/`

## Pattern
```ts
export const getAnnouncements = (): Promise<Announcement[]> =>
  executeQuery<Announcement[]>(supabase.from(ANNOUNCEMENTS_VIEW).select("*").eq("school_slug", SCHOOL_SLUG));

export const getUpcomingEvents = (limit: number): Promise<SchoolEvent[]> =>
  executeQuery<SchoolEvent[]>(supabase.rpc("get_upcoming_events", { p_school_slug: SCHOOL_SLUG, p_limit: limit }));
```
Types are camelCase and match the view columns.

## Rules
- Query defaults: `retry: 1`, `refetchOnWindowFocus: false`
- A failed refetch logs one console warning; no toast, built content stays
- Each page owns one hook (`HomePage.hooks.ts`) and one loader returning the same shape
- `SchoolProvider` loads the `schools` row for `SCHOOL_SLUG`, memoizes it, exposes `useSchool()`; the build fails with a clear message if the row is missing
