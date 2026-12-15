# QA

- [ ] Settings menu shows "Portals" after Athletics; it opens `/settings/portals`
- [ ] Type a parent portal address, click away: it autosaves ("Saved to your draft")
- [ ] Both addresses appear on the Review and publish screen with the labels "parent portal address" and "teacher portal address"
- [ ] After publish, the website top bar shows the link(s) set
- [ ] Type `abc` in a field: a clear error shows and nothing invalid is saved or published
- [ ] Clear a field: the link disappears from the site after publish
- [ ] Someone who cannot edit settings sees the fields read-only
- [ ] At 390px the card fits, no sideways scroll
- [ ] `pnpm --filter admin typecheck` and eslint pass with zero warnings
