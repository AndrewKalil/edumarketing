# Domain 26 — Welcome announcement helpers

## Parent
`tickets/63-welcome-announcement/context.md`

## Why
Admin preview and the Sunland site must agree on which announcement is the welcome block and which ones the hero shows.

## End state
- `getWelcomeAnnouncement(announcements)` returns the live announcement with `isWelcome`, or `null`.
- `getHeroAnnouncements(announcements, limit)` returns live announcements in the existing order (pinned first, then newest), **excluding the welcome one**, capped at `HERO_ANNOUNCEMENT_LIMIT`.
- Announcement type gains `subtitle: string | null` and `isWelcome: boolean`.
- Post validity rule unchanged (a subtitle alone does not make a post valid).

## Builds on
- `packages/domain/tickets/25-announcement-posts`
