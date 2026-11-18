# 02. Decisions log

These decisions are settled. Ask the owner before reopening any of them.

| # | Decision | Reason |
|---|---|---|
| D1 | **Plain React, not Next.js** | The owner's component system, coding rules and standards are built for plain React. Keeping them intact matters more than server-rendering features. |
| D2 | **No Payload CMS (for now)** | Too much complexity for the scope. Tier 1 needs no CMS. Tier 2's editing needs are small and fit a custom admin on Supabase. Payload may be revisited later if several schools need heavy features such as version history and approval chains. |
| D3 | **Phase 1 has no backend** | Tier 1 means the owner edits content by hand. Typed content files in the repo are simpler, free and fast. |
| D4 | **Content files use the same shapes as the database** | Phase 2 swaps only the data layer's implementation. Pages and components do not change. |
| D5 | **Supabase free tier for Phase 2** | One provider for the database, logins, storage and server functions. The owner already knows it. Free-tier limits (pausing, no backups, size) are mitigated as described in `04_TECHNICAL_DESIGN.md`. Upgrade to Pro when revenue allows. |
| D6 | **Cloudflare Pages for hosting** | Free, allows commercial use, and serves static React apps with small functions. Vercel Hobby is not allowed for paid client work. Supabase does not host front-end apps. |
| D7 | **Pre-render public pages** | A client-only React app shows an empty page to Google and Facebook. Pre-rendering fixes search and link previews. |
| D8 | **Multi-tenant from day one** | The platform will be sold to other schools. Every table carries `school_id`, and row-level security isolates schools. |
| D9 | **Facebook, not WhatsApp** | WhatsApp has no official way to post to Channels. Tier 2 includes a one-step "Share to Facebook" button (the share dialog, no API). Automatic posting is Tier 3 and out of scope. |
| D10 | **Open Sans, one family** | The serif and display fonts looked generated. Open Sans is standard, readable and familiar. It is also used for the wordmark. |
| D11 | **Design direction: "living yearbook"** | Real photos, real names and titles, hunter green and gold from the uniform. Calm, left-aligned layouts with no loud colour blocks. Approved by the owner. |
| D12 | **Gendered titles are derived** | Roles are stored neutrally (for example `senior_master`, `head_prefect`) and worded by gender ("Senior mistress", "Head girl"), with a manual override. |
| D13 | **"Expired" is computed** | Events are past when their end (or start) time has passed. Announcements hide after `expires_at`. Nobody has to untick anything. |
| D14 | **Student consent enforced in the database** | A student cannot be published unless parental consent is recorded. |
| D15 | **Uniform images are the school's own posters** | The uniform option photos are cropped from the school's official uniform posters. They are illustrative images, which is acceptable for showing uniforms. Use real photos if the school provides them later. |
| D16 | **Contact form by email** | Phase 1: a serverless function plus an email service. Phase 2: also stored in the database. |
| D17 | **Every colour is per school, derived from one primary (+ optional accent)** | The platform is multi-tenant. One shared `deriveTheme` function generates the full palette in OKLCH and enforces WCAG contrast, so any school's colour works without a designer. Semantic colours (success, warning, danger) and typography stay fixed. See `07` §16. |
