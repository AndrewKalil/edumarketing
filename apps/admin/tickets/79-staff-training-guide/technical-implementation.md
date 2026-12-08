# Technical implementation

## Files
- `docs/training/staff-guide.md` — one section per admin screen the Editor role sees, sentence case, no jargon ("draft" explained once). Button and field names copied from the `*.constants.ts` copy in `apps/admin/src`.
- `docs/training/session-agenda.md` — 60-minute agenda with a hands-on task per area
- `docs/training/staff-guide.pdf` — exported from the Markdown (command below)

## PDF export
No pandoc on the build machine. Convert with `marked` (already in the workspace store) and print with headless Chrome:

```bash
node -e "const {marked}=require('marked');const fs=require('fs');const md=fs.readFileSync('docs/training/staff-guide.md','utf8');fs.writeFileSync(process.argv[1],'<!doctype html><meta charset=utf-8><style>body{font:11pt/1.5 system-ui,sans-serif;max-width:46em;margin:2em auto}blockquote{color:#666;border-left:3px solid #ccc;margin:0;padding-left:1em}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:4px 8px}h2{page-break-before:always}</style>'+marked.parse(md))" "$TMP/staff-guide.html"
chrome --headless --disable-gpu --no-pdf-header-footer --print-to-pdf=docs/training/staff-guide.pdf "$TMP/staff-guide.html"
```

Re-run after every change to the Markdown so the two match.

## Rules
- Screenshots come from the staging admin with seed data, never production. Until captured, each spot is a `> Screenshot: ...` line.
- No school-specific text beyond the example school name; use Sunland only in screenshots.
- Never invent facts: contact line for help is a `[placeholder]` until the owner confirms.
- Describe the UI as built. Where it differs from `CLAUDE.md` (lock indicator, Announcements menu entry) the ticket context says so.
