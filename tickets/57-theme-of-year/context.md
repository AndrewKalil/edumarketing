# 57 — Theme of the year

## Summary
School admins can set the theme of the current school year (for example "Equipped for every good work") and its reference. Today the home hero already reads `themeText` / `themeReference` from the published data, but no admin screen edits them.

## Why
The proposal says staff edit what the site shows. The theme is the hero headline, so it must not need a developer.

## Goals
- A "Theme of the year" card in Settings edits the current year's theme and reference (autosave into the draft, published like any other change).
- The first-run checklist gets its "Add the theme of the year" item back.

## Scope
In: the child below. Out: the hero photo (`hero_media_id`, needs focus-point and crop previews, own ticket later); year rollover's theme step (row 15 of ticket 56).

## Checked
- Public site: `apps/sites/sunland/src/pages/HomePage/Hero/Hero.utils.ts` reads the theme from data. Not hardcoded.
- About page "Soaring to excellence." (`apps/sites/sunland/src/constants/copy/about.ts`) is the school's watchword, a different thing. It stays as the school site's own fixed copy.

## Children
| Ticket | Folder |
|---|---|
| Theme of the year card + checklist item | `apps/admin/tickets/80-theme-of-year` |
