# Ticket 02 — QA checklist

- [ ] View source of a built page: `<style id="school-theme">` appears before any stylesheet link
- [ ] `<meta name="theme-color">` equals the school's primary
- [ ] `grep -rniE "#[0-9a-f]{3,8}\b" apps/web/src --include=*.scss --include=*.tsx` returns only `semantic.scss` (and none in components)
- [ ] Changing the school's brand colours and rebuilding changes the whole site with no code change
- [ ] Switch to the navy+red, maroon+gold and light-blue fixture schools: visual match with `sunland-design-pdfs/04_theming/`
- [ ] No flash of unstyled/wrong colour on a hard reload (throttle CPU, watch first paint)
- [ ] `/__theme` is absent from the production build
- [ ] Contrast pairs on the dev page are all green for every fixture theme
