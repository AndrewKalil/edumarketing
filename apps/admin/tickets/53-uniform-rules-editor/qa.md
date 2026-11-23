# QA — apps/admin/53-uniform-rules-editor

- [ ] `pnpm -r typecheck` passes with zero errors
- [ ] `pnpm -r lint` passes with zero warnings
- [ ] The seed rules for Pre-K to Grade 3 open as two bullets with "Girls:" and "Boys:" in bold; no `**` or `-` characters are visible
- [ ] Opening a group and blurring the editor without typing creates no draft change (Review changes shows nothing for `rules_md`)
- [ ] Typing a new bullet and blurring saves; Review changes shows the Markdown diff for `rules_md`
- [ ] The toolbar has only Bold, Italic, Link, Bullet list, Numbered list; each has a tooltip and works with its keyboard shortcut
- [ ] `aria-pressed` follows the formatting at the cursor
- [ ] A link can be added from the inline popover; a non-https address is refused with a message
- [ ] Clearing all text saves `null` (same as before)
- [ ] The saved value is plain Markdown that renders the same in the preview and in `react-markdown` on the website
- [ ] "How it looks on the website" is collapsed by default, opens on click, and matches the saved text
- [ ] A group whose `rules_md` contains a heading, table, image, code or HTML shows the old editor and the unsupported-formatting note; its text is unchanged
- [ ] Restoring or undoing a draft change in Review updates the editor content
- [ ] The field is read-only when the page is read-only and the toolbar is disabled
- [ ] Events and Announcements still use `MdEditor` and behave as before
- [ ] Tab order: name, photos, editor toolbar, editor, preview toggle; focus ring visible on each
- [ ] Axe reports no new violations; 390 px toolbar does not overflow
