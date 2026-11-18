# Sunland Baptist Academy website: project handoff

This folder contains everything needed to build the Sunland Baptist Academy website, and the reusable school website platform behind it, from scratch.

**Owner and developer:** Andrew Kalil Ortiz
**First client:** Sunland Baptist Academy, Freeport, Grand Bahama, The Bahamas
**Status:** design approved, ready to build. Nothing has been built yet in this project.

> **This folder is the only source of truth.** Ignore any earlier plans you may come across that mention Payload CMS, Next.js or WhatsApp. They were all dropped.

---

## For the AI agent: start here

1. Read the files in this order:

| # | File | What it gives you |
|---|---|---|
| 1 | `docs/01_PROJECT_BRIEF.md` | Who, what, why, scope, phases, timeline, constraints |
| 2 | `docs/02_DECISIONS.md` | Every key decision and the reason behind it. Do not reopen these without asking. |
| 3 | `docs/03_DESIGN_SPEC.md` | How every page looks and behaves: tokens, components, page layouts |
| 4 | `docs/07_DESIGN_SYSTEM.md` | **The design system for the whole platform**: every empty, loading, error and permission state on the public site, the full admin panel, the views for each role, components and copy |
| 5 | `design-reference/` | Static HTML: every public page, the public pages in their empty and edge states (`states/`), and every admin screen (`admin/`). Open `index.html` in a browser. |
| 6 | `docs/04_TECHNICAL_DESIGN.md` | Architecture, data layer, Supabase, hosting, security, operations |
| 7 | `supabase/schema.sql` | Draft database schema, row-level security, storage and functions (Phase 2) |
| 8 | `content/content-model.ts` | TypeScript types for all content, shared by Phase 1 files and Phase 2 tables |
| 9 | `content/sunland-seed.json` | Sunland's real content, ready to turn into Phase 1 content files and Phase 2 seed data |
| 10 | `docs/05_USER_STORIES.md` | The work, as stories with acceptance criteria, in Phase 1 and Phase 2 |
| 11 | `docs/06_OPEN_QUESTIONS.md` | What still needs confirming with the school. Never invent these facts. |

2. **The owner's coding standards come first.** The owner has a React component system, coding rules and conventions (their `CLAUDE.md` and related files). They are added to the repository separately and **override anything in this folder about code structure, naming, tooling or patterns.** If they are not in the repository yet, ask for them before writing code.

3. **Your first task** is in `docs/05_USER_STORIES.md` under "Getting started": propose the ticket breakdown and repository setup for Phase 1, in the owner's ticket format, and wait for approval before building.

## For Andrew: how to use this folder

1. Create the new repository and copy this folder in. Suggested location: `/docs/handoff/`, with `design-reference/` alongside it.
2. Add your `CLAUDE.md`, coding standards and component library to the repository.
3. Start the agent with the prompt in `KICKOFF_PROMPT.md`.

## Folder contents

```
README.md                     this file
KICKOFF_PROMPT.md             prompt to paste into a fresh agent session
docs/
  01_PROJECT_BRIEF.md
  02_DECISIONS.md
  03_DESIGN_SPEC.md
  04_TECHNICAL_DESIGN.md
  05_USER_STORIES.md
  06_OPEN_QUESTIONS.md
  07_DESIGN_SYSTEM.md         states, edge cases, admin panel, roles, components, copy
supabase/
  schema.sql                  Phase 2 draft: tables, enums, RLS, storage, functions
content/
  content-model.ts            content types (single source of truth for shapes)
  sunland-seed.json           Sunland's real content
design-reference/
  index.html                  map of every reference screen
  states/*.html               public pages in empty and edge states
  admin/*.html                every admin screen, per role and state
  *.html                      every page, static, in the approved design
  assets/site.css             reference stylesheet (all tokens and components)
  assets/site-states.css      public state components (empty notes, fallbacks)
  assets/admin.css            admin reference stylesheet
  assets/theme.js             reference deriveTheme(): every colour from the school's primary (07 §16)
  assets/theme-default.css    Sunland's generated theme, used by the reference pages
  assets/img/                 all photographs, cropped as used
  assets/fonts/               Open Sans variable font plus licence
```
