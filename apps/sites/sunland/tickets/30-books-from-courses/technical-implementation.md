# Technical implementation (paths under `apps/sites/sunland/src/`)

## Data
- `ResourcesPage.utils.ts`: `getResourcesPageData` also loads course grades through the academics service (reuse what `CoursePage` uses; add one function in `services/academics/` only if none returns all course grades with grade, course and category). `getResourcesView` drops the `BookList` document filter and `bookColumns`; adds `bookGrades: BookGrade[]`.
- Types in `ResourcesPage.types.ts`: `BookGrade { grade: GradeInfo; courses: { courseName: string; books: string[] }[] }`. Build with `splitBookList` from `@edumarketing/domain`; order grades by grade sort order, courses by course sort order, both as the DB returns them.
- Remove `BOOK_LIST_COLUMNS` (`ResourcesPage.constants.ts:22`) and the `sortByGrade`/`splitIntoColumns` use if no other caller.

## UI
- `BooksSection/BooksSection.tsx` rewritten: grade chips (`useState` selected grade, `all` default; constant for the all value), then one block per grade: grade heading, then per course a subheading and a `<ul>` of books. Remove `DownloadLink` and `BooksSection.utils.ts` (`getBookListLabel`).
- Extract `GradeBooks/` sibling component for one grade block (one component per file).
- Pre-rendered: filter defaults to all so the static HTML holds every book (works without JS and in print). The filter only hides blocks with the `hidden` attribute client side.
- Print: `@media print` in the section's module SCSS (use `@apply`): hide chips, show all blocks unless one grade chosen; avoid page break inside a course block.
- Copy in `constants/copy/resources.ts`: keep `heading`, `emptyTitle`, `emptyTextPrefix` if still used; add chip "All grades" and a "Print" hint only if the design PDFs show one (`sunland-design-pdfs/`); else no new copy.
- No hex literals; theme tokens only.

## Multi-select and PDF
- `BooksSection.hooks.ts`: `selectedGrades: string[]` (empty = all); `onToggleGradeHandler(gradeId)` adds/removes; `onClearGradesHandler` (the "All grades" chip) empties it. A grade block is hidden when `selectedGrades` is non-empty and does not include it.
- `BooksDownload/` sibling component: button "Download PDF" (busy and failed states like the calendar's). Hook `usePdfDownload` in `BooksSection/hooks`: dynamic `import("./booksPdf")` on click, builds from the visible grades, then `pdf.save(...)`.
- `BooksSection/booksPdf/` (jsPDF, already a dependency, same pattern as the calendar PDF): `booksPdf.ts` (`createBooksPdf`, `downloadBooksPdf`), `.types.ts`, `.constants.ts`, `.utils.ts` (file name `<slug>-book-lists-<year>.pdf`, line wrapping). Portrait letter. Per grade: `addPage` (except the first), header (crest, school name, grade title), then courses: bold course name, books one per line wrapped. A course block that does not fit the page moves whole to the next page when it would fit there; a longer one splits. Continuation pages repeat the header. Footer: school year label and "Printed <date>".
- The crest and theme colour code is shared with the calendar PDF: move `getPdfColors`, `loadCrest`, `PdfColors`, `PdfCrest`, `CREST_PIXELS`, `THEME_TOKEN` to `utils/pdfBranding/` and import them from both.

## Cleanup
- `ResourcesPage.constants.ts` / `.types.ts`: remove book-document fields.
- `constants/copy/resources.ts:5` lede mentions book lists; keep (still true).

```
pnpm --filter sunland typecheck
npx eslint --fix <changed files>
pnpm --filter sunland build   # pre-render check
```
