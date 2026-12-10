# Technical implementation

Files under `backend/seed-assets/`:

| File | Change |
|---|---|
| `terms/terms.sql` | Two FACTS terms: Christmas 2026-08-31 to 2026-12-18 (midterm 22 to 26 Oct); Easter / Summer 2027-01-04 to 2027-06-18 |
| `events/events.sql` | Events from the school calendar photos, plus 2026-27 Bahamas public holidays. Staff-only items left out |
| `academics/academics.sql` | Keeps the school-day timetable; adds grades (Pre-K, Kindergarten, Grades 1 to 12), course categories, courses and course_grades from FACTS |
| `about/about.sql` | 5 reasons (3 reworded, 2 kept), no history rows, principles unchanged |
| `athletics/athletics.sql` | 5 teams (no coach, no Sports day), 4 honours |
| `school/contact.sql` | Address, phone, email, hours; bank stays a placeholder |
| `documents/` | Placeholder PDFs, `documents.sql`, `documents-files.json` removed |
| `gallery/` | Removed from `config.toml`: source of the photos not verified |

`config.toml` `sql_paths`: drop `documents.sql` and `gallery.sql`.
Course categories are an editorial grouping (Languages, Mathematics, Sciences, ...) made when seeding; the school can rename them in the admin.
Run: `pnpm db:reset`.
