# 01. Project brief

## 1. The client

**Sunland Baptist Academy** is a private Christian (Baptist) school in Freeport, Grand Bahama, The Bahamas.

- **Divisions:** an elementary (lower) school from pre-K to Grade 6, and a high school from Grade 7 to Grade 12.
- **Motto, on the school crest:** "Discipline, Christian values, knowledge". Watchword: "Soaring to excellence".
- **Theme for 2026–27:** "Equipped for every good work" (2 Timothy 3:17).
- **Athletics brand:** the **Sunland Stingers** ("Stinger Nation"). The senior boys basketball team won the Hugh Campbell Basketball Classic in 2020 and 2023.
- **Spelling and conventions:** British and Bahamian English (colour, programme, enrol). The school uses exam names such as GLAT, BJC and BGCSE.
- **Principal (2026–27):** Ms. Kellie Brown.

## 2. The product

A public website for Sunland, built on a reusable platform that can be sold to other schools.

**Audiences and their needs:**
- **Current parents:** dates, uniforms, book lists, lunch, forms, contact. Mostly on phones.
- **Prospective families:** who the school is, academics, admissions.
- **Students:** events, athletics, lunch.
- **School staff:** in Tier 2, updating content themselves.

**Pages:**
1. Home
2. About us
3. Academics
4. Admissions
5. Stingers (athletics)
6. Calendar
7. Parent resources
8. Contact
9. Announcements (Phase 2)

## 3. Service tiers (as sold to the school)

| Tier | What the school gets | Who edits content |
|---|---|---|
| **Tier 1: Website** | The full public website | The owner (Andrew), by hand, paid per hour |
| **Tier 2: School-managed** | The same website plus an admin panel | School staff, with roles and draft/publish |
| Tier 3: Connected school | Online payments, FACTS/RenWeb, automatic Facebook posting | Not part of this build |

**Update (17 Nov 2026): the school has chosen Tier 2.** The build is still done in two phases: the public site launches first (Phase 1), then the admin (Phase 2) follows without rebuilding pages.

## 4. Phases

### Phase 1: Tier 1 public site

**Target:** live in early January, before the school's second term.
- A plain React app using the owner's component system and coding standards.
- No backend. Content is stored in typed files in the repository. Images and PDFs are in the repository.
- Pages are pre-rendered to static HTML for search engines and link previews.
- Hosted free on Cloudflare Pages.
- One small serverless function emails contact form messages to the office.

### Phase 2: Tier 2 admin

**Target:** the end of January (Tier 2 is confirmed).
- **Supabase (free tier):** Postgres, Auth, Storage, Edge Functions and row-level security.
- **A small admin we build ourselves** in React with the owner's components.
- **Staff can edit:**
  - events, term dates and holidays
  - announcements
  - lunch menus
  - documents
  - people (staff and student leaders)
  - athletics teams and honours
  - uniforms
  - admissions information
  - courses and the school day
  - About page content
  - school details and theme of the year
- **Workflow:** drafts, preview in the real design, and publish. Section-limited editors.
- **One-step "Share to Facebook"** for announcements.
- **Multi-tenant from day one** (`school_id` on everything), so other schools can be added.

## 5. Constraints

- **Coding standards:** the owner's standards, `CLAUDE.md` and component system override this folder on code matters.
- **Budget:** free tiers where possible (Cloudflare Pages, Supabase free). Plan for the free-tier limits described in `04_TECHNICAL_DESIGN.md`.
- **Privacy:** the site shows children's names and photos. Parental consent must be recorded before a student is published. No student data beyond name, role, year and photo.
- **Accessibility:** WCAG 2.2 AA.
- **Performance:** parents use phones on mobile data. Pages must be fast.
- **Honesty:** never invent facts about real people or the school. Placeholders in [square brackets] stay until the school confirms them.

## 6. Out of scope

- Payload CMS and Next.js (both dropped)
- WhatsApp integration of any kind
- Online payments
- FACTS/RenWeb integration
- Automatic Facebook posting
- Parent or student accounts
- Grades, attendance
- A blog beyond announcements
- Multiple languages

## 7. Definition of done for Phase 1

1. All eight pages match `03_DESIGN_SPEC.md` and `design-reference/` on desktop (1440px) and phone (390px).
2. Sunland's seed content is in place. Placeholders are listed in `06_OPEN_QUESTIONS.md`.
3. The sticky menu, the top bar scrolling away, dropdowns, the mobile menu and the team hover photos all work as specified.
4. Lighthouse mobile scores are at least 90 for Performance, Accessibility, Best Practices and SEO on Home and Parent resources.
5. The contact form delivers to the school's email address.
6. The site is deployed on Cloudflare Pages at the school's domain, with HTTPS.
7. A short owner guide explains how to edit each content file and deploy.
