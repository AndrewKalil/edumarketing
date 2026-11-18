# Ticket 01 — QA checklist

- [ ] With the local stack seeded, `useHomeContent` returns Sunland's school, 3 upcoming events and the home page sections
- [ ] No component or page imports `~integrations/supabase` (grep)
- [ ] Stopping the database (or blocking the network) leaves the pre-rendered content visible and logs only a console warning
- [ ] An unknown `VITE_SCHOOL_SLUG` produces the "not set up" page
- [ ] Image URLs resolve to Storage public URLs; `srcset` uses the `-1200` and `-2000` variants
- [ ] Query keys are constants (no inline arrays in hooks)
- [ ] Hooks and services tests pass; coverage ≥ 80% on `src/services`
