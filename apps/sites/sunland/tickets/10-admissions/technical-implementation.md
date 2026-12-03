# Sunland site 10 — Technical implementation

Data hook `useAdmissionsContent()`: steps, dates, fees, requiredDocuments, application form document. Steps render as an ordered list (`<ol>`) with step numbers in the accent colour (CSS counter, not hand-typed numbers). Fees render as a table on desktop and stacked rows on mobile.

Download links use the document's public URL with `download` only when the file is a PDF; show file size via a util `formatFileSize(bytes)` in `~utils`.

## As built
- Data comes from `usePageData` (`useAdmissionsPage`), not a separate content hook.
- Fixed copy is in `src/constants/copy/admissions.ts`. The head lede and the key dates heading use the admissions year and drop it when empty.
- Without a current `application_form` the button is left out and "Ask the office for the application form." shows under the buttons. The button shows the file size.
- The questions band uses the school's phone and email, and offers only the ones that are saved.
- "What to bring" and "Fees" share one band, hidden when both lists are empty.
