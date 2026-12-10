# 69 — Teachers page

## Summary
A Teachers page on the school website so current teachers feel appreciated: a flat list of cards with circle photo (or initials), name and a short bio written by the school. The bio also says what the teacher teaches, as plain text.

## Why
`people` already holds staff and the admin already edits them. The only thing missing is a place for a bio.

## Owner decisions (2026-12-10)
- Keep it very simple. No change to existing people data.
- A teacher is a person with role **Teacher** (or Lead teacher). The bio and the subjects taught go in one description field.
- ~~Subjects are plain text inside the bio~~ **Changed 2026-12-10:** subjects are a **link** between teacher and course (`person_courses`), so renamed, hidden or removed courses stay correct. The bio stays free text and no longer carries the subjects.
- Seeded teachers are **shown on the website** (was hidden).
- **One flat list**, no grouping by division.
- Current teachers only. Own page `/about/teachers`, linked from About.
- FACTS is not connected (tier 2). Teachers are pulled once by hand into the gitignored seed; editors edit from there.

## Scope
In: the children below. Out: division grouping, years served, former staff, a FACTS sync, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| done | Backend | `people.bio_md` column, public view, teacher seed. Draft update then publish verified in a rolled-back transaction | `backend/tickets/62-teacher-bio` |
| partial | Admin | About field in the person dialog for teachers. Built, lint and typecheck clean; QA items needing the running admin are unticked | `apps/admin/tickets/98-teacher-bio-field` |
| partial | Site | `/about/teachers` page, About link and menu item. Built and pre-rendered; visual QA (circle, markdown, empty state, 390px) unticked | `apps/sites/sunland/tickets/33-teachers-page` |
| partial | Backend | `person_courses` link table, public view, seed links, teachers shown. Built without QA run; link counts checked (164 links, all public) | `backend/tickets/63-person-courses` |
| partial | Domain | `PersonCourse` type and helper | `packages/domain/tickets/29-person-courses` |
| partial | Admin | Courses taught multi-select in the person dialog | `apps/admin/tickets/99-teacher-courses-field` |
| partial | Site | Course links on teacher cards | `apps/sites/sunland/tickets/34-teacher-course-links` |

## Order
backend 62 → admin 98 and site 33 (built). Then backend 63 → domain 29 → admin 99 → site 34.
