# QA

- [ ] Open a teacher dialog, edit fields, close it, repeat 6 times: the page scrolls after every close
- [ ] Delete a document from its dialog: the page scrolls afterwards
- [ ] Remove an upload during document setup: the page scrolls afterwards
- [ ] Open the mobile menu at 390px, widen the window past 960px: the page scrolls
- [ ] In the console set `document.body.style.overflowY = 'hidden'` with no overlay open: scroll returns within about a second
- [ ] While a dialog is open the page behind it does not scroll
- [ ] After `pnpm install`, `node_modules/.../scrollLocker.js` has no `'g'` flag on the regex
- [ ] eslint zero warnings; `pnpm -r typecheck` clean
