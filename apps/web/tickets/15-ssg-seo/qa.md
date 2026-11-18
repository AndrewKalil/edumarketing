# Ticket 15 — QA checklist

- [ ] `pnpm --filter web build` writes an HTML file per route with the content already inside `<main>`
- [ ] View-source of `/calendar` shows the term table and events (not an empty `#root`)
- [ ] Titles follow `Page name | School name`; Home follows `School name | Location`
- [ ] Each page has one canonical URL and Open Graph tags
- [ ] `sitemap.xml` and `robots.txt` exist and are correct
- [ ] Home HTML contains valid `School` JSON-LD without placeholder values
- [ ] No hydration warnings in the browser console
- [ ] The site works with JavaScript disabled (content, navigation, mobile menu, contact form)
- [ ] Lighthouse CI passes (≥ 90 mobile) on Home and Resources
- [ ] A publish in the admin leads to a rebuild within ~5 minutes (staging)
- [ ] The SSG library decision is recorded in this ticket
