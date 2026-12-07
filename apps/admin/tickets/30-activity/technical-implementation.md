# Ticket 30 — Technical implementation

Built (`apps/admin/src/services/activity`, `apps/admin/src/pages/ActivityPage`):
- `getActivityPage` reads `activity_log` newest first, keyset-paged by `id` (25 per page, fetches 26 to know if there is more). Filters: section, person, from/to. `activity_log.user_id` points at `auth.users`, not `profiles`, so there is no embed: person names come from a second `profiles` query for the ids on the page. Dates are school-local days; `getActivityRangeBounds` converts them to UTC (`to` is exclusive, the day after).
- Row titles: one batched query per table for the visible page, using `ACTIVITY_TITLE_COLUMNS` (table to its name column). Tables not listed and deleted rows get the "an item" fallback. Cached with the page by React Query (`useInfiniteQuery`).
- `getActivityPeople`: Person filter options = `school_members` of the school, names from `profiles`.
- `buildActivitySentence` (pure, in `ActivityPage.utils.ts`): person ("Someone" when the profile is gone), past-tense verb from `ACTIVITY_VERBS`, title in quotes, " in {section}". `publish` rows use their stored summary. Singleton tables (school profile, branding) name the thing itself. The relative time is rendered beside the sentence by `ActivityItem`, not inside it. No pronouns.
- Filters are URL params (`section`, `person`, `from`, `to`) so a filtered view survives refresh.
- Pagination is a "Load more" button.

Stale in the original text: the profiles join and the time inside the sentence (see above). The route was a placeholder in `SCHOOL_SCREEN_ROUTES`; it now has its own `<Route>` and the list is empty.

## Tests
Paused (see `CLAUDE.md`). Original plan, for when tests resume:
Sentence building for each action; deleted item fallback; filter-to-query mapping incl. timezone; section-editor scoping (only their sections returned, as enforced by RLS in an integration test against the local DB); pagination; empty state; axe; 390px.
