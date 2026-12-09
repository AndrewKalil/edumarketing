# 62 — Announcements as a feed: hero carousel, post feed, composer

## Summary
Announcements move from "a section at the bottom of home plus a list page" to a **social-post experience**:

- **Home hero** plays the newest announcements as a carousel after the normal hero. The bottom-of-home announcements section goes away.
- **Announcements page** becomes a feed of posts (photo, text, attachment shown inline), like a Facebook page.
- **Admin** lists and composes announcements as posts, with a live preview of what families will see.

Visual design: the canvas "Announcements redesign: hero carousel, feed, composer" (https://claude.ai/artifact/J98bio3be7bbyhzkZ6bUco). Four boards: home hero, public feed, admin composer, admin post list.

## Why
Staff think of announcements as posts, and families expect a feed. The home page should lead with what is new instead of burying it below the fold.

## Design (owner decisions, 2026-12-09)
- **Hero**: first slide is the existing hero, unchanged. After 3 seconds it advances through up to **6** newest live announcements (pinned first, then newest first). Each announcement slide has a gold button to the announcements page. Pauses on keyboard focus (not hover); respects `prefers-reduced-motion` (no autoplay; arrows and dots only). With zero announcements the hero does not move.
- **Home**: `AnnouncementsCarousel` section and the pinned `NoticeStrip` are removed. Pinned posts are first in the hero.
- **Feed page** (`/announcements`): one centred column of post cards, "Show older announcements" button plus infinite scroll replaces pagination. A photo-only post shows only the photo. Detail route `/announcements/:slug` stays for share links.
- **Optional text**: a post needs at least one of headline, body, photo. Photo-only is allowed; its photo needs alt text like every public image.
- **No comments or reactions.**
- **Admin**: list shows posts as the families see them, with status chips; composer is a dialog (no Save button; autosave into the draft; "Done" closes). Edit-in-place for an existing post opens the same dialog.
- Nothing school-specific in code: author name and avatar come from school data.

## Scope
In: the children below. Out: comments, reactions, multi-photo posts, video, scheduling UI changes beyond what the composer shows, email notifications.

## Order
backend 55 → domain 25 → admin 91 → admin 92 → site 26 → site 27.

## Children
| # | Status | Ticket | Folder |
|---|---|---|---|
| 1 | in progress | Optional title/body, content check, auto slug, public view | `backend/tickets/55-announcement-posts` |
| 2 | done | Post validity rule, hero limit constant, post display helpers | `packages/domain/tickets/25-announcement-posts` |
| 3 | partial | Post composer dialog with live preview (built; browser QA pending, local Supabase was not running) | `apps/admin/tickets/91-announcement-composer` |
| 4 | partial | Admin announcements list as posts (built, lint and typecheck clean; browser QA pending) | `apps/admin/tickets/92-announcements-post-list` |
| 5 | partial | Hero carousel, remove home section and notice strip (built; lint, typecheck, build clean; browser QA pending, Chrome extension not connected) | `apps/sites/sunland/tickets/26-hero-announcements` |
| 6 | partial | Public feed page and post card (built; lint, typecheck, build clean; browser QA pending, Chrome extension not connected) | `apps/sites/sunland/tickets/27-announcements-feed` |

## References
- `docs/schema.md` §2.6 (announcements), §2.11 (drafts)
- `apps/admin/tickets/88-google-apps-restyle` (sheet, chips, dialogs)
- `apps/sites/sunland/tickets/05-announcements`, `apps/admin/tickets/16-announcements`
- Current code: `apps/sites/sunland/src/pages/HomePage/AnnouncementsCarousel/`, `apps/sites/sunland/src/pages/AnnouncementsPage/`, `apps/admin/src/pages/AnnouncementEditPage/`
