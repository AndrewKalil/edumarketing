# Admin 79 — Staff training guide

## Parent
`tickets/56-tier-two-launch/context.md`

## Why this ticket exists
The proposal promises a training session and a written guide for office staff ($300 line item).

## What you will have at the end
A short plain-language guide (PDF and Markdown in `docs/training/`) covering: sign in, the screen layout, how changes save (autosave into a draft), each content area, submit for approval, review and publish, undo, uploading photos and documents, sharing an announcement to Facebook, messages, your profile, who to call. Plus a one-page session agenda.

"Office staff" means the **Editor** role: every content section, Messages and Activity; no Users or Settings; cannot publish (submits for approval). A short part for school admins covers approving and publishing.

## Updated against the code (2026-12-08)
- **No "Start editing" step.** The topbar lock indicator described in `CLAUDE.md` is not built: `useIsReadOnly()` returns `false`, so fields are editable as soon as a screen opens. The guide describes the UI as it is. When the lock indicator ships, add a "Start editing / Done editing" step to the guide.
- **Announcements has no menu link.** Commit `bcd1d52` removed `Announcements` from `NAVIGATION_ITEMS` in `packages/domain`, so it is missing from the sidebar *and* from the dashboard quick actions (`getSectionLinks` finds no entry). The page itself works at `/<school>/announcements`. The guide describes the menu entry the design system specifies (sidebar group "News & dates") and the agenda flags it. Restoring the entry is a separate fix, not part of this ticket.
- **Screenshots.** No staging admin is reachable from the build machine. The guide marks each screenshot spot with `> Screenshot: ...`; capture them from staging with seed data before the session.

## What this builds on
Admin tickets 16–25, 28 (users), 29 (messages), 31 (profile), 39 (lunch item drawer).

## References
- `docs/schema.md` §2.11 (draft and publish)
- `sunland-design-pdfs/` for screen names
- `packages/domain/src/permissions/permissions.ts` (who sees what)
