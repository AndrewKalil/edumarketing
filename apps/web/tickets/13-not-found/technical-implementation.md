# Ticket 13 — Technical implementation

`NotFoundPage` shows the heading and copy from the catalogue, links to Home, Admissions, Calendar and Contact (from the `NAVIGATION` constant, not hard-coded paths), and the school's phone if present. `SchoolNotConfiguredPage`: minimal markup, no theme tokens, no crest; text "This school website isn't set up yet.". Both render `<meta name="robots" content="noindex">`. The SSG build emits `404.html` (Cloudflare Pages serves it with 404 for unknown paths).

## Tests
Renders inside the shell with navigation; links resolve; noindex meta present; school-not-configured has no brand elements; axe.
