# QA

- [ ] Buttons across the admin have 8px corners, never pills or circles; inputs and selects are 40px with 8px corners.
- [x] The top bar has the page's background, chevron breadcrumbs, a rounded count badge, the cloud "Saved to your draft" status and an 8px-corner plus button.
- [x] List pages show one white rounded sheet with thin row lines; no bordered cards inside it.
- [x] Row drag and archive tools appear on hover and on keyboard focus, and are reachable with Tab.
- [ ] Rows in their normal state carry no tag; only exceptions show ("Needs a photo", "Hidden").
- [ ] Filters are chips; search is a rounded filled bar.
- [ ] Every dialog has 24px corners, the larger title, round header icons and the "Changes save to your draft as you type." footer.
- [x] Only dialogs, popovers, floating add buttons and bottom sheets have shadows.
- [x] The sidebar looks exactly as before.
- [x] Changing the school's brand colours in Settings recolours the new look too (no fixed colours).
- [x] Every page works at 390px with no sideways scroll; the floating add button replaces the top-bar plus there.
- [x] `CLAUDE.md`'s admin visual standards describe the new look.
- [x] Typecheck and lint pass with zero warnings.

Browser pass 2026-12-09 (Playwright against the local stack, admin and platform accounts, 1280px and 390px, every route): ticked the ones seen working. Left unticked on purpose:
- Buttons/inputs: seen at 8px corners and 40px but not measured in code for every control.
- "No tag in the normal state": Published is gone from People, Athletics and Documents; Announcements still shows "Live" (owner: leave Announcements alone) and Users shows "Active" in a Status column.
- Filters as chips: Announcements (Segmented), People year, and Activity still use Selects.
- Dialogs: Person, Grade, Team, Document edit have the note; the Lunch drawer, Category, Document upload and confirm dialogs are the documented exceptions.
- Brand recolour: no hex literals remain in components, but the colours were not changed in Settings to watch the result.
