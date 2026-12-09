# Technical implementation

Inside the existing announcements module from ticket 25 (no flat siblings):
- `*.types.ts`: add `subtitle: string | null` and `isWelcome: boolean` to the announcement shape.
- `*.utils.ts`:
  - `getWelcomeAnnouncement = <T extends { isWelcome: boolean }>(items: T[]): T | null` returns the first with `isWelcome` (the DB guarantees one).
  - Hero helper: if one already exists from ticket 25, change it in place to filter out `isWelcome`; do not add a second.
- Export through the module barrel.
- Both helpers take the visibility context (`getHeroAnnouncements(posts, context)`, `getWelcomeAnnouncement(posts, context)`), as the existing hero helper does.

Command: `pnpm --filter @edumarketing/domain typecheck`.
