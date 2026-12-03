# 50 — School colours

## Summary
One saved brand per school drives both the admin and the school's website. School admins change the colours themselves in Settings. Sunland starts on its approved green and gold palette.

## Why
- The admin has Sunland's colours written into `apps/admin/src/styles/theme-defaults.scss`; the site reads the database, which holds navy and gold in `seed.dev.sql`. The two apps disagree.
- Admin 05 (theming) and the Brand card of admin 27 were never built.

## Goals
- Admin and site read the same `school_branding` row
- A school admin changes primary and accent, publishes, and both apps follow
- A school admin can go back to the approved palette

## Key decision: pinned colours
`theme_overrides` (platform admin only) holds the approved palette. It applies **only while the school's primary and accent equal the pinned ones**. Other colours get a freshly derived palette. The pins are never edited or deleted by a school, so "Reset to approved colours" always works. No database permission changes.

## Scope
In: Sunland dev seed colours, shared resolve rule, admin theming, Brand colours card in Settings.
Out: crest, wordmark and share image editing, the other Settings cards (admin 27), site rebuild on publish (site 14), tests (paused).

## Known limit
Until site 14 exists, pre-rendered pages show the previous colours for a moment after a publish; the browser then applies the new ones.

## Children, in build order
| # | Ticket | Folder |
|---|---|---|
| 1 | Resolve the brand theme | `packages/domain/tickets/18-brand-theme-resolve` |
| 2 | Sunland brand seed | `backend/tickets/48-sunland-brand-seed` |
| 3 | Site uses the shared rule | `apps/sites/sunland/tickets/16-brand-resolve` |
| 4 | Admin theming | `apps/admin/tickets/05-admin-theming` |
| 5 | Brand colours card | `apps/admin/tickets/70-brand-colours` |
