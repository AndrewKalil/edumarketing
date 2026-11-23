# Admin ticket 53 — Uniform rules editor

## Parent

`tickets/40-uniforms-ux-polish`

## Why

Seen in the browser: Rules uses the shared `MdEditor`, a Markdown source editor with about 20 toolbar buttons (code, table, HR, image, task list...). Staff see `- **Girls:** white polo...` as raw text, and the hint "Markdown." is below the fold. The rules are two or three bullet points with a bold lead-in; nothing else is needed, and the extra buttons let staff add things the website was never designed to show.

## End state

- A new `RichRulesField` (in `apps/admin/src/components/fields/`) replaces `MarkdownField` on the Uniforms page only. It edits bold, italic, links and bullet or numbered lists with a toolbar of five buttons (Bold, Italic, Link, Bullet list, Numbered list), each with a tooltip and a keyboard shortcut. Staff never see Markdown syntax.
- **Storage does not change.** `uniform_groups.rules_md` stays Markdown text. The editor loads Markdown and saves Markdown, so the public site, the Review changes screen, the seed and the draft diff keep working unchanged.
- **Same autosave behaviour**: saves on blur through `useAutosaveField` (`AutosaveMode.Blur`, `emptyToNull`). Nothing is written when the user did not change the content: opening a group and blurring must not rewrite `rules_md`, even if the editor would serialise the text slightly differently (for example `*` bullets to `-`).
- **Legacy guard**: if the stored Markdown contains anything the editor cannot represent (headings, tables, images, code, raw HTML, task lists), that group shows the old `MarkdownField` and a note "This text uses formatting the simple editor does not support." Nothing is dropped or converted silently.
- **Preview**: a "How it looks on the website" panel under the editor renders the current value with `react-markdown` and the same element whitelist the public site uses (`p, strong, em, ul, ol, li, a`, `skipHtml`). It is collapsed by default and opens with one click.
- The hint "Markdown. Shown beside the photos on the website." becomes "Shown beside the photos on the website."
- Seed content (`- **Girls:** ...` bullets) opens as a bullet list with bold lead-ins and, untouched, stays byte-identical in the draft.

## Dependencies added

`@tiptap/react`, `@tiptap/starter-kit` (limited to paragraph, bold, italic, link, bullet list, ordered list), `@tiptap/markdown`. Pin the current 3.x versions at install time and commit the lockfile. Admin only. If you would rather not add a dependency, the fallback is to keep `MdEditor` with its toolbar trimmed and add the preview panel only; say so before implementation starts.

## Builds on

- `apps/admin/tickets/08-use-autosave-field`
- `apps/admin/tickets/51-uniform-group-accordion` (rules sits under the photos in the open card)

## References

- `apps/admin/src/components/fields/MarkdownField/` (kept as is for Events and Announcements)
- `apps/admin/src/pages/UniformsPage/UniformGroupCard/`
- `backend/seed-assets/uniforms/uniforms.sql` (the real rules text to test against)
- `apps/web/tickets/12-announcements/context.md` (the public Markdown whitelist)
