# Ticket 18 — Lunch menus

## Parent
`tickets/08-admin-content-screens/context.md`

## Why this ticket exists
The canteen manager's daily tool: a Monday–Friday board per week, week navigation, copying last week, and "No lunch" days. It is the most intricate board screen and the main use case of section editors, so it must be fast on a phone.

## What you will have at the end
Week picker header, five-day board (desktop), accordion (mobile), per-day No-lunch toggle with note, item rows (name, kind, More: description, price, special, dietary tags, photo), drag reorder within a day, week card (title, notes), states for missing/past/holiday weeks, **Copy this week to next**.

## What this builds on
Tickets 08–10, 14; backend 09, 18 (`copy_lunch_week_to_draft`); domain dates.

## Key concepts
**A week is created with its five days.** "Start an empty week" records one `create lunch_weeks` plus five `create lunch_days` (weekday 1–5) in one batch (the database requires exactly five days and at least one meal or a No-lunch day at publish). Adding items later creates `lunch_items` rows referencing the day id.

**Copy.** "Start from last week's menu" calls `copy_lunch_week_to_draft` (server-side, so the copy is reviewable/undoable); disabled with "There's no menu for the previous week to copy." when the previous week doesn't exist.

**States** (design §11.9): week missing; copy target exists (server error mapped to "A menu for that week already exists. Open it."); a holiday event on a day → hint with one-tap "Mark No lunch"; past week read-only with "Duplicate to a future week" (school admin may "Edit anyway": UI rule; flagged for optional database enforcement); Thursday-or-later banner when next week is missing.

**Differences from the PDF.** No "Update website" bar; edits to a live week are drafts reviewed on the review screen. "Published week edited" is simply a draft with changes.

**Mobile.** Accordion with today open by default; item rows stack; "More" opens inline.

## Affected files
`src/pages/LunchPage/*` and subcomponents `WeekPicker/`, `LunchBoard/`, `LunchDay/`, `LunchItemRow/`, `WeekCard/`, `LunchEmptyWeek/`; services `lunch`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §11.9, §6.9, §10.3
- `sunland-design-pdfs/03_admin/12_lunch-week.pdf`, `13_lunch-week-not-started.pdf`, `05_dashboard-section-editor-canteen.pdf`, `24_phone-gallery.pdf`
- Backend `09-lunch`, `18-draft-engine-rpcs`
