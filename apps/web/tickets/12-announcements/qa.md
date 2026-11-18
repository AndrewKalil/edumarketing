# Ticket 12 — QA checklist

- [ ] List matches `08_announcements-list.pdf`; empty matches `09_announcements-empty.pdf`
- [ ] Detail matches `10_announcement-detail.pdf`; expired slug matches `11_announcement-no-longer-available.pdf`
- [ ] Loading and error states match `12_announcement-loading-and-error.pdf`
- [ ] Pinned announcements come first, then newest
- [ ] Raw HTML in the body is not rendered; links to other domains carry `rel="noopener noreferrer"`
- [ ] A brand-new announcement (not in the last build) returns correct `og:title`, `og:description`, `og:image` from the Pages Function
- [ ] Facebook Sharing Debugger shows the right title and image for a published announcement (staging)
- [ ] Unknown slug returns the not-available page with a 404 status
- [ ] Axe clean
