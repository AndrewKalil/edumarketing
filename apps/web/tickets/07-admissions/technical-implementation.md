# Ticket 07 — Technical implementation

Data hook `useAdmissionsContent()`: steps, dates, fees, requiredDocuments, sections (`admissions.head|steps|dates|bring|fees|questions`), application form document. Steps render as an ordered list (`<ol>`) with step numbers in the accent colour (CSS counter, not hand-typed numbers). Fees render as a table on desktop and stacked rows on mobile.

Download links use the document's public URL with `download` only when the file is a PDF; show file size via a util `formatFileSize(bytes)` in `~utils` (tested).

## Tests
Each list empty → section hidden except "How to apply" (Empty note); placeholder date; fee note + link; form present/absent; step order; axe.
