# QA

- [ ] `CategoryColour` values match the backend 66 check constraint exactly (same 12, same spelling)
- [ ] Every `CATEGORY_ICONS` name exists in lucide-react (the admin 103 and site 36 maps compile)
- [ ] `resolveCategoryIcon(null)`, `("")` and `("NotAnIcon")` return `BookOpen`; `("Atom")` returns `Atom`
- [ ] `resolveCategoryColour` returns `brand` for null and for an unknown key; a valid key is returned as is
- [ ] `searchCategoryIcons("")` returns the whole list in list order; `("math")` finds Calculator through keywords; `("FLASK")` is case-insensitive
- [ ] `getNextCategoryColour([])` returns `red`; with `red` used it returns `orange`; with all 11 non-brand used it cycles back to `red`
- [ ] No icon name appears twice; no label appears twice
- [ ] `pnpm -r typecheck` clean; domain exports reach both apps
