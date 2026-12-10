# 71 — Achievements

## Summary
Academic achievements (a title, a year label, an optional description and photo) that staff manage under Academics, plus a public **Achievements** page on the Sunland site that merges them with the existing Athletics honours.

## Why
The school wants to show what students accomplish in the classroom as well as on the field. Athletics already has honours; academics has nothing equivalent.

## Owner decisions (2026-12-10)
- **Two lists, two sources.** Academic achievements are a new table managed in **Academics › Achievements**. Athletic ones stay as the existing **Athletics › Honours**. No migration of honours.
- **Year is a plain text label** (`year_label`, for example `2025–26` or `2018–19`), never a `school_years` link, so past years can be entered without creating school years. Same as honours.
- **No category field.** Every achievement is academic; the athletic side is the honours table.
- The site gets its **own page `/achievements`**. It merges both lists in one year-by-year ledger with All / Academic / Athletics filter chips. The Athletics page keeps its Honours section and links to the new page.
- Up to **3 featured** academic achievements show as photo highlights above the ledger. Honours have no photo and cannot be featured.
- The design mockup (artifact "Achievements – site + admin design") is a **guide only**. Build with existing components and styles: `PageHead`, `Section`, `ui.*` classes, `HonoursSection` rows on the site; `SectionMenu`, `SortableList`, `HonourYearGroup`, `FilterChip`, `DialogDoneFooter` in the admin. No new visual language.
- Titles, descriptions and years are entered by the school. Seed ships only what the owner supplied or a cited source states (backend 65); nothing invented.

## Scope
In: the children below. Out: moving honours into the new table, categories, achievements on the home page, student names or per-person links, FACTS sync, tests (paused).

## Children
| Status | Area | Ticket | Folder |
|---|---|---|---|
| partial | Backend | `achievements` table, policies, draft registration, public view | `backend/tickets/64-achievements` |
| partial | Domain | `Achievement` type, year grouping and merge helpers, featured cap | `packages/domain/tickets/30-achievements` |
| done | Admin | Academics › Achievements list page and menu entry | `apps/admin/tickets/101-achievements-list` |
| done | Admin | Achievement dialog (add and edit, photo, feature switch) | `apps/admin/tickets/102-achievement-dialog` |
| done | Seed | Owner-supplied achievements and honours with photos | `backend/tickets/65-achievements-seed` |
| done | Site | `/achievements` page, nav item, link from Athletics | `apps/sites/sunland/tickets/35-achievements-page` |

## Order
backend 64 → domain 30 → admin 101 → admin 102. Site 35 needs backend 64 and domain 30; it can run in parallel with the admin.
