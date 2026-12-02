# Sunland site 14 — QA checklist

- [ ] `pnpm --filter sunland build` writes an HTML file per route with the content already inside `<main>`
- [ ] View-source of `/calendar` shows the term table and events (not an empty `#root`)
- [ ] Titles follow `Page name | School name`; Home follows `School name | Location`
- [ ] Each page has one canonical URL and Open Graph tags
- [ ] `sitemap.xml` and `robots.txt` exist and are correct
- [ ] Home HTML contains valid `School` JSON-LD without placeholder values
- [ ] No hydration warnings in the browser console
- [ ] The site works with JavaScript disabled (content, navigation, mobile menu, contact form)
- [ ] Lighthouse mobile scores 90 or more on Home and Resources
- [ ] A new announcement's link preview shows its title and image
- [ ] An unknown announcement address returns a 404 status
- [ ] A publish in the admin leads to a rebuild within ~5 minutes (staging)
- [ ] A change outside this site and the shared folders does not rebuild it
