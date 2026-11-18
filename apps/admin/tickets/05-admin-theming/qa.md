# Ticket 05 — QA checklist

- [ ] Sunland's admin shows its green/gold (derived tokens); buttons, links, active nav and focus rings follow the school
- [ ] Switching school (two-school user) switches the colours immediately
- [ ] Platform → Schools uses the neutral theme
- [ ] Success/warning/danger colours are identical for every school
- [ ] The three fixture themes keep text legible everywhere (axe contrast)
- [ ] No dark-mode toggle is visible
- [ ] Focus ring is 3px accent with 2px offset on dark and light surfaces
- [ ] `grep` for hex in `apps/admin/src` returns only `semantic.scss`
