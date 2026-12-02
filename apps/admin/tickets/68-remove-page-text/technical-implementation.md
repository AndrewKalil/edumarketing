# Ticket 68 — Technical implementation

All paths under `apps/admin/src/`.

- `constants/routes.ts`: remove `SchoolRoutePath.PageText`.
- `constants/navigation.ts`: remove the `SectionKey.Pages` entry and the unused `Type` icon.
- `routes/AppRoutes/AppRoutes.constants.ts`: remove the Page text placeholder.
- `services/memberships/memberships.constants.ts`: `SECTION_LABELS.pages` becomes "School years".
- `pages/{About,Admissions,Academics}Page/*InfoStrip`: remove the link and its sentence; delete the `stripPageText*` copy.
- `pages/AcademicsPage/TimetableSchedules`: remove the sentence and link.
- `pages/UniformsPage/UniformsStrip`: remove the supplier item, `pageTextPath` and the `supplier*` copy; update the component comment.

Commit: `feat - remove page text (68-remove-page-text)`
