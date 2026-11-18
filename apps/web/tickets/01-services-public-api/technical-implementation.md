# Ticket 01 — Technical implementation

## Service pattern (one file shown; the rest follow it)
```ts
// src/services/events/events.ts
import { resolveQuery } from "@kalortech/shared-logic";
import { supabase } from "~integrations/supabase";

import { EVENTS_VIEW } from "./events.constants";

export const getEvents = (schoolSlug: string) =>
  resolveQuery(supabase.from(EVENTS_VIEW).select("*").eq("school_slug", schoolSlug).order("starts_at"));

export const getUpcomingEvents = (options: UpcomingEventsOptions) =>
  resolveQuery(supabase.rpc("get_upcoming_events", { p_school_slug: options.schoolSlug, p_limit: options.limit }));
```
`resolveQuery` infers the camelized type from the generated schema (the `public_api` schema must be in the generated types, backend ticket 00/19). Use `executeQuery` with explicit domain types where inference is awkward (RPC returning `jsonb`, e.g. the lunch week).

## Query keys (`events.constants.ts`)
```ts
export const EVENTS_QUERY_KEYS = {
  all: ["events"] as const,
  list: (schoolSlug: string) => ["events", "list", schoolSlug] as const,
  upcoming: (schoolSlug: string, limit: number) => ["events", "upcoming", schoolSlug, limit] as const,
};
```

## Page-level hooks (examples)
`useHomeContent()` → school, upcoming events (3), pinned announcement, page sections for `home.*`, people for the leadership strip. `useCalendarContent()`, `useResourcesContent()`, … Each hook composes several `useQuery` calls and returns a single typed object plus `isLoading`/`hasError`. They live next to the page (`HomePage.hooks.ts`) because they are single-use.

## SchoolProvider
Resolves the slug, loads `public_api.schools` row, exposes `{ school, isLoading }`; unknown slug → `school = null` and the router renders the "not set up" page. Memoized value (provider pattern from `03-components.md`).

## Failure behaviour
`QueryClient` default `onError` logs `console.warn` only; no toasts. `retry: 1`. With seeded `initialData`, a failed refetch leaves the built content on screen.

## Tests
- Each service builds the right query (mock the Supabase client at the module boundary and assert table/view name, filters, ordering)
- Hooks (`renderHookWithQueryClient` from `@kalortech/shared-logic/testing`): returns data; on error keeps `initialData`
- `SchoolProvider`: unknown slug → null school; known → populated
- Lint rule check: `grep -rn "supabase" src/pages src/components` finds nothing
