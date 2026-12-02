# Sunland site 10 — Technical implementation

Data hook `useAdmissionsContent()`: steps, dates, fees, requiredDocuments, application form document. Steps render as an ordered list (`<ol>`) with step numbers in the accent colour (CSS counter, not hand-typed numbers). Fees render as a table on desktop and stacked rows on mobile.

Download links use the document's public URL with `download` only when the file is a PDF; show file size via a util `formatFileSize(bytes)` in `~utils`.
