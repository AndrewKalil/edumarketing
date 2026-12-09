# 63 — Welcome announcement on the home page

## Summary
The home page "Welcome, Ms. Kellie Brown" block (after the student leadership strip) stops being hard-coded copy. Staff mark one announcement as **the welcome announcement** and it renders in that layout: photo left, headline, larger subtitle line, body with links, photo caption from the photo description.

## Why
The welcome text is fixed copy in `WELCOME_COPY` with `[bracketed]` placeholders. Staff cannot change it. Announcements already have photo, headline and markdown body, so the block can reuse them.

## Design (owner decisions, 2026-12-09)
- **New flag `is_welcome`, separate from `is_pinned`.** `is_pinned` keeps its current meaning (first in the hero and feed, several allowed) and is not touched.
- **At most one welcome announcement per school.** Marking another one replaces the current one. The database enforces it; the admin does the swap for the user.
- **Subtitle** is a new optional field, the larger line under the headline. Admin label: "Subtitle".
- **Body is rich text** in the composer (`MarkdownField`: bold, italic, links). Stored as markdown in `body_md`; existing rows need no change. The site renders it with the existing sanitising `Markdown` component; links get the green text and gold underline from the design.
- **Photo caption** is the photo description (alt text), plain text. No new field.
- **Placement:** after the student leadership strip, where `WelcomeSection` is today.
- **No welcome announcement = no block.** The hard-coded principal welcome copy is retired.
- A welcome announcement is shown only in the welcome block: it is left out of the hero carousel (it would repeat the same content). It still appears in the feed.
- Set from two places: the composer add bar (new "Welcome" button) and the announcements list (new row action).

## Scope
In: the children below. Out: more than one welcome post, a caption field, editing the heading prefix, changes to `is_pinned`.

## Order
backend 56 → domain 26 → admin 93 → site 28.

## Children
| # | Ticket | Folder |
|---|---|---|
| 1 | `subtitle` and `is_welcome` columns, one-welcome rule, public view | `backend/tickets/56-announcement-subtitle-welcome` |
| 2 | Welcome pick and hero selection helpers | `packages/domain/tickets/26-welcome-announcement` |
| 3 | Subtitle field, rich body, welcome toggle, auto-swap, welcome preview | `apps/admin/tickets/93-welcome-and-rich-body` |
| 4 | Welcome block on home, remove hard-coded welcome, welcome post leaves hero | `apps/sites/sunland/tickets/28-welcome-block` |

## References
- `tickets/62-announcements-feed/context.md`
- `apps/sites/sunland/src/pages/HomePage/WelcomeSection/` (layout to keep)
