# 69 — Teachers page

## Summary
A Teachers page on the school website so current teachers feel appreciated: a flat list of cards with circle photo (or initials), name and a short bio written by the school. The bio also says what the teacher teaches, as plain text.

## Why
`people` already holds staff and the admin already edits them. The only thing missing is a place for a bio.

## Owner decisions (2026-12-10)
- Keep it very simple. No change to existing people data.
- A teacher is a person with role **Teacher** (or Lead teacher). The bio and the subjects taught go in one description field.
- Subjects are **plain text** inside the bio. No link to course pages, no link table.
- **One flat list**, no grouping by division.
- Current teachers only. Own page `/about/teachers`, linked from About.
- FACTS is not connected (tier 2). Teachers are pulled once by hand into the gitignored seed; editors edit from there.

## Assumption to confirm
Seeded teachers start with **Show on site off**, so editors switch each on after adding a photo and checking the bio. Flip in backend 62 if the owner wants them visible at once.

## Scope
In: the children below. Out: course links, division grouping, years served, former staff, a FACTS sync, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial | Backend | `people.bio_md` column, public view, teacher seed. Built and applied locally; 1 QA item (draft update then publish) needs the admin, left unticked | `backend/tickets/62-teacher-bio` |
| partial | Admin | About field in the person dialog for teachers. Built, lint and typecheck clean; QA items needing the running admin are unticked | `apps/admin/tickets/98-teacher-bio-field` |
| partial | Site | `/about/teachers` page, About link and menu item. Built and pre-rendered; visual QA (circle, markdown, empty state, 390px) unticked | `apps/sites/sunland/tickets/33-teachers-page` |

## Order
backend 62 → admin 98 and site 33. No domain ticket needed.
