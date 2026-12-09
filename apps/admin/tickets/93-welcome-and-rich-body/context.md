# Admin 93 — Subtitle, rich body, welcome announcement

## Parent
`tickets/63-welcome-announcement/context.md`

## Why
Staff need to write the welcome post (subtitle, links in the text) and mark it as the home welcome without confusing it with pinning.

## End state
- Composer gets an optional **Subtitle** field between headline and text. Hint: "Shown larger under the headline."
- Composer text field is rich text (`MarkdownField`: bold, italic, links, lists). Label stays "What is the news?".
- The add bar gets a **Welcome** button, next to Pin. Tooltip: "Show as the welcome message on the home page". Pin is unchanged.
- The announcements list gets a welcome icon button per post (tooltip "Make this the home welcome" / "Remove from home welcome"; visible on hover and focus, always visible when set). The current welcome post shows a "Home welcome" chip (the button itself shows on hover and focus like the other row tools).
- Marking a post clears the current welcome post in the same draft change, so the one-welcome rule never blocks publish. After the swap a toast says "<title> is no longer the home welcome." (the old one is cleared at once, so a standing note would never show).
- Preview toggle gets a third option, **Home welcome**, shown when the post is the welcome one. It renders the welcome layout (photo left, caption = photo description).
- Feed preview shows the subtitle under the headline.
- Fields autosave; no Save button.

## Builds on
- `backend/tickets/56-announcement-subtitle-welcome`, `packages/domain/tickets/26-welcome-announcement`
- `apps/admin/tickets/91-announcement-composer`, `92-announcements-post-list`
- `apps/admin/src/components/fields/MarkdownField/`

## References
- Atomic batch writer used by `apps/admin/tickets/39-lunch-item-drawer`
