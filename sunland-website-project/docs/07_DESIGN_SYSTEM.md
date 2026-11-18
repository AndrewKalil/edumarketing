# 07. Design system: public site and admin panel

**Status:** approved direction. **Scope:** the whole platform. That means the public site in every content state, and the Tier 2 admin panel for every user type.

**How this fits with the other documents:**
- `03_DESIGN_SPEC.md` describes how each public page looks **when it is full of content**: layouts, tokens and components.
- **This document** describes:
  - what happens when content is missing, partial, too long, late, broken or forbidden
  - the full admin panel
  - the shared rules that keep both sides consistent
- If the two disagree on a public page *layout*, `03` wins. On *states and edge cases*, this document wins.

**Reference screens:**
- `design-reference/admin/*.html`: every admin screen and state described here
- `design-reference/states/*.html`: public pages in their empty and edge states

Open `design-reference/index.html` for a map of all reference files.

**Implementation:** build all of this with the owner's component system. Where an owner component already exists (Button, Dialog, Toast, Table…), configure or style it to match this spec. Do not create a duplicate. Component names here are descriptive, not required file names.

---

## Contents

1. [Principles](#1-principles)
2. [Foundations](#2-foundations)
3. [Content rendering rules (both sides)](#3-content-rendering-rules-both-sides)
4. [The state model](#4-the-state-model)
5. [Public site: state components](#5-public-site-state-components)
6. [Public site: edge-case matrix, page by page](#6-public-site-edge-case-matrix-page-by-page)
7. [Admin: layout and navigation](#7-admin-layout-and-navigation)
8. [Admin: component library](#8-admin-component-library)
9. [Roles, permissions and per-role views](#9-roles-permissions-and-per-role-views)
10. [Content lifecycle and status](#10-content-lifecycle-and-status)
11. [Admin: screen specifications](#11-admin-screen-specifications)
12. [Feedback, errors and confirmations](#12-feedback-errors-and-confirmations)
13. [Copy catalogue](#13-copy-catalogue)
14. [Accessibility (admin additions)](#14-accessibility-admin-additions)
15. [Definition of done for any screen](#15-definition-of-done-for-any-screen)
16. [Theming: every colour comes from the school](#16-theming-every-colour-comes-from-the-school)

---

## 1. Principles

**Public site:**

1. **Never break, never look broken.** No section may show an empty heading, an empty grid, "undefined", a broken image icon, a dead link or a spinner that never ends. Every data-driven region has a designed answer for "there's nothing here".
2. **Hide what is optional, explain what is promised.** A section that nobody was sent to can quietly disappear when empty. A section that a menu link, quick link, footer link or button points to must **always render**, using an empty note that tells the parent what to expect and who to ask. (The list of promised sections is in §6.1.)
3. **Never invent.** If a fact is missing, the site either leaves it out or says it hasn't been posted yet. It never shows sample or fake data in production.
4. **Old content is worse than no content.** Past events, expired announcements and last year's book lists drop out automatically (`04_TECHNICAL_DESIGN.md` §4). Then rule 2 applies.
5. **Pre-rendered first, live second.** The public site shows the last-built content instantly. Live data refreshes quietly. If the live refresh fails, the visitor never sees an error; they keep the built content.

**Admin panel:**

6. **Calm, plain and forgiving.** The users are school staff, often on a phone, between classes. Use one clear primary action per screen and plain words. Nothing important is ever lost: drafts autosave locally, deletes are confirmed, and archive comes before delete.
7. **Show only what the user can do.** Sections a user can't edit are not in their navigation. Actions they can't take are hidden. One exception: an action that is blocked *because of the content* (e.g. "Publish" on a student without consent) is **shown disabled, with the reason next to it**. That way people learn the rule.
8. **The admin tells the truth about the public site.** Every item shows whether, where and until when it is visible to the public, in words ("Live on the site until Fri 20 Nov").
9. **Same data, same words.** Labels in the admin match what the public sees ("Coming up", "Parent resources", "Head girl").

---

## 2. Foundations

### 2.1 Shared tokens

All tokens are defined in `03_DESIGN_SPEC.md` §2: colours, Open Sans, spacing, breakpoints and motion. Both the public site and the admin use the same token source.

**Every brand colour is per school.** It is derived from the school's primary (and optional accent) colour by `deriveTheme` (§16). Hex values in this document and in `03` are **Sunland's values, given as examples**. In code, always use the token, never the hex.

### 2.2 Semantic state colours (new, both sides)

All pairs meet WCAG AA for text on their background.

| Token | Text / icon | Background | Border | Use |
|---|---|---|---|---|
| `info` | `#173F2A` | `#E3EFE6` (mint) | `#CFE0D4` | Neutral notes, empty notes, "not posted yet" |
| `success` | `#1F5C38` | `#E5F2EA` | `#BFDCC9` | Saved, published |
| `warning` | `#6E4F0E` | `#FBF3DF` | `#E8D3A0` | Needs attention: scheduled soon, storage 80%, missing alt text, consent missing |
| `danger` | `#9B2C24` | `#FBEAE8` | `#EBC3BF` | Errors, destructive actions, failed upload |
| `neutral` | `#3A4540` | `#F3F5F4` | `#DCE3DE` | Archived, past, disabled |

- **Danger button:** fill `#9B2C24`, hover `#7F231D`, white text.
- **Never use colour alone.** Every state also has an icon or a word.

### 2.3 Admin type scale

The admin is denser than the public site. Same family (Open Sans), smaller sizes:

| Role | Size / line height | Weight |
|---|---|---|
| Page title (H1) | 26 / 1.25 | 700 |
| Section title (H2) | 19 / 1.3 | 700 |
| Card or group title (H3) | 16 / 1.35 | 600 |
| Body | 15 / 1.55 | 400 |
| Label | 14 / 1.4 | 600 |
| Help, meta, table header | 13 / 1.45 | 400 (header 600, uppercase **not** used) |
| Badge | 12 / 1 | 600 |

On mobile (≤960px), the admin body stays at **16px** so iOS does not zoom into inputs. Inputs are always at least 16px.

### 2.4 Admin spacing, shape, elevation

- **Spacing:** 4px base. Steps: 4, 8, 12, 16, 20, 24, 32, 40, 56.
- **Radius:** **4px** for inputs, buttons, cards and badges (badges 999px). The admin is a tool, so slightly softer than the public site's 2px is fine.
- **Borders:** 1px `line` (#DCE3DE). Input borders 1px `#93A39A`.
- **Elevation:**

| Element | Shadow |
|---|---|
| Card | none, border only |
| Dropdown or popover | `0 12px 28px rgba(23,63,42,.14)` |
| Dialog | `0 24px 60px rgba(14,42,27,.28)` |
| Toast | `0 10px 24px rgba(14,42,27,.20)` |
| Sticky action bar | `0 -6px 16px rgba(14,42,27,.06)` |

- **Z-index scale:** content 0, sticky bars 20, sidebar 30, dropdown 40, drawer 50, dialog 60, toast 70.

### 2.5 Icons

- **One icon set across the platform.** Use the owner's set if they have one; otherwise Lucide.
- **Size and stroke:** 20px with a 1.75 stroke in the admin, 18px in public buttons. Icons sit next to text. Icon-only buttons must have an `aria-label` and a tooltip.
- **Fixed meanings, don't reuse:**

| Meaning | Icon |
|---|---|
| Calendar / events | calendar |
| Announcements | megaphone |
| Lunch | utensils |
| Documents | file-text |
| People | users |
| Athletics | trophy |
| Uniforms | shirt |
| Admissions | clipboard-list |
| Academics | book-open |
| About | info |
| Page text | type |
| Settings | settings |
| Users | user-cog |
| Messages | inbox |
| Activity | history |
| Preview | eye |
| Publish | upload-cloud |
| Archive | archive |
| Delete | trash-2 |
| Drag handle | grip-vertical |
| Facebook share | share-2 |

### 2.6 Motion

- **Durations:** 150ms for hover and press. 200ms for popover, drawer and dialog in/out (ease-out in, ease-in out).
- **Toasts** slide up 8px and fade.
- **Skeleton shimmer:** a 1.2s linear sweep, **disabled under `prefers-reduced-motion`** (the skeleton becomes static grey).

---

## 3. Content rendering rules (both sides)

These rules apply everywhere data is rendered. Put them in shared helpers and test them.

### 3.1 Missing values

| Value | Rule |
|---|---|
| Optional text field empty or only whitespace | Leave out the element **and** its label, separator or line. Never render "Coach: " with nothing after it. |
| Required text missing (data error) | Public: leave out the item and log a console warning. Admin: show the item with a `warning` badge saying "Missing title". |
| Image path set but the file fails to load | Use the `onError` fallback (§5.4). Never show a broken image icon. |
| Image missing | Use the image-less layout variant of the component (§5.4). Never show the dashed design-time placeholder in production. |
| Alt text missing | Public: render with `alt=""` and log a warning. Admin: the item shows a `warning` badge, "Add a description", and publishing is blocked until it's added. |
| Link URL invalid | Render as plain text, not a link. |
| Document file missing | Leave the link out (Phase 2 rows always have a file; in Phase 1 the seed uses "(coming soon)", see `05` C-07). |

### 3.2 Placeholder text `[like this]`

- Text containing `[` … `]` is unconfirmed content (`06_OPEN_QUESTIONS.md`).
- **Public, production:** shown as written. The school agreed to launch with some placeholders. Rows marked "Blocks launch" in `06` must be resolved before launch.
- **Public, non-production:** wrapped in `<mark class="ph-text">` with a warning background, so placeholders are easy to spot.
- **Admin:** any field whose value contains `[…]` gets a small `warning` hint below it: "This looks like a placeholder. Replace it before publishing." It does not block publishing.

### 3.3 Long and short content

| Case | Rule |
|---|---|
| Long single words (URLs, emails) | `overflow-wrap: anywhere` on all text containers. |
| Long names or titles in cards and portraits | Wrap. Never truncate a person's name. Team and event titles also wrap. |
| Excerpts (announcement lists, dashboard) | Clamp to 2 lines with `-webkit-line-clamp`. The full text is on the detail page. |
| Table cells | Wrap. Wide tables scroll horizontally in `.tbl-box` with a visible right-edge fade when overflowing. |
| Markdown body very long | No limit on public pages, with a 40em measure. In admin previews, the scroll lives inside the preview frame. |
| Very short lists (1 item) | Grids keep their column width (a single uniform card does not stretch to full width). Rows lists render normally. |
| Very long lists | Public: no pagination except announcements (10 per page). Admin: lists paginate at 25 with "Load more" on mobile and page numbers on desktop. |

### 3.4 Counts, plurals, numbers

- **Plurals** through one helper: "1 event", "2 events", "No events". Never "1 event(s)".
- **Money:** amounts are text fields (`amount_text`, e.g. "$1,250 per term"). Show them as written. The lunch item `price` is numeric and displays as `$4.50` (BSD = USD, `$` with no currency code).
- **File sizes:** "240 KB" and "3.4 MB", using 1 decimal place above 1 MB.

### 3.5 Dates and times

- **Formats** come from `03_DESIGN_SPEC.md` §6. Always the school time zone.
- **Relative phrases** in the admin only: "Today", "Tomorrow", "Yesterday", "in 3 days", "2 hours ago". Use absolute dates beyond 7 days.
- **Ranges:**
  - same day: "Thu 12 Nov, 3:00 to 6:00 pm"
  - several days: "Mon 26 to Fri 30 Oct"
  - across months: "Mon 30 Nov to Fri 4 Dec"
- **All-day events** show no time.
- **TBC dates** show the stored `date_text` ("[Date]") in place of the date, in the muted colour.

### 3.6 Ordering (default everywhere unless a screen says otherwise)

| Content | Order |
|---|---|
| Rows with `sort_order` | `sort_order`, then `created_at` |
| Events | `starts_at` ascending. In the admin "Past" tab, descending. |
| Announcements | pinned first, then `publish_at` descending |
| Documents in a grade list | grade order: Pre-K, Grade 1 … Grade 12, then others alphabetically |
| People | `sort_order`. Admin default sort: principal, vice principal, senior master/mistress, lead teacher, teacher, coach, office, other. |

---

## 4. The state model

Every region that shows data (a public section, an admin list, a dashboard card, a form) must handle every state below. In code review, check each region against this table.

| State | Meaning | Public site | Admin |
|---|---|---|---|
| **Ready** | Data present and valid | Normal design | Normal design |
| **Empty** | Valid response, zero visible items | §6: hide, or show an Empty note if promised | Empty state with an action (§8.14) |
| **Partial** | Some items or fields missing (no photo, no coach, TBC date) | Per-field rules in §3 and §6 | Item shown with `warning` badges for anything that blocks publishing |
| **Loading** | Waiting for data | Never visible on pre-rendered routes. Client-only routes show a skeleton (§5.5). | Skeleton matching the layout. No blank screen. A spinner only inside buttons. |
| **Stale** | Built content shown, live refresh pending or failed | Silent. Keep the built content. | n/a |
| **Error** | Request failed | Pre-rendered: silent, keep built content. Client-only route with no data: error block (§5.6). | Inline error block with "Try again" (§12) |
| **Offline** | No connection | As error | Top `warning` banner "You're offline. Changes will be saved when you reconnect." Save is disabled; local autosave continues. |
| **Forbidden** | User lacks permission | n/a (public data is public) | Hidden from navigation. Direct URL: Forbidden page (§11.25). |
| **Not found** | Item doesn't exist or isn't visible | 404 / "no longer available" page (§6.11) | "This item was deleted or never existed" with a "Back to list" link |

---

## 5. Public site: state components

These are the only new public components. They use the public tokens from `03`.

### 5.1 Empty note (`EmptyNote`)

Used inside a promised section when it has no content.

- **Container:** `info` background (mint `#E3EFE6`), 1px `#CFE0D4` border, 2px radius, padding 28px (22px on mobile), max-width 40em.
  - If the section itself is mint, use a white background with a `#CFE0D4` border instead.
- **Contents, top to bottom:**
  1. **Title:** H4 style (18/600, ink), e.g. "Uniform details coming soon"
  2. **Text:** body 17px, `ink-2`, 1–2 sentences
  3. **Optional action:** a `.more` link ("Contact the office") or a `.dl` link to a related document that *does* exist.
- **No icon and no illustration.** Keep it calm and in keeping with the yearbook style.
- **Placement:** where the content would be. The section heading and intro stay above it.
- **Copy:** each section has its own wording in §13.1.

### 5.2 Notice strip (announcements)

Already specified in `03` §4.9. Hidden when there's no pinned, visible announcement. Never shows an empty strip.

### 5.3 Fallback hero

When the school has no hero image, or it fails to load:
- The same 640px (520px mobile) block with a solid `primary` (#173F2A) background.
- The crest at 8% opacity, 360px, positioned bottom-right, decorative (`alt=""`).
- The text stays as designed.
- **If the theme is missing too:** the title is the school name ("Sunland Baptist Academy") and the subtitle is the address town ("Freeport, Grand Bahama"), or omitted if that is empty.

### 5.4 Image fallbacks by component

| Component | No image / image fails |
|---|---|
| Photo in a split (5/7, 7/5) | Remove the photo column. The text column spans the full width with the 40em measure. |
| Wide photo (About, Stingers hero) | Remove the figure and its caption. |
| Mosaic | Render only items with images. **4 images:** 7/5 then 6/6. **3:** 7/5 then 12. **2:** 6/6. **1:** full-width 16:9. **0:** hide the section. |
| Yearbook portrait (students) | Mint 4:5 frame with the crest centred at 40% width and 30% opacity. The name and role caption stay. |
| Staff portrait (120px) | Mint square with the person's **initials** in 600 weight, 36px, primary colour. |
| Team box | No hover image. The box is otherwise unchanged. |
| Uniform option | Mint 3:5 frame with a shirt icon (48px, `#6C7A71`) and the caption below. |
| Announcement | Leave out the image block. The list item has no thumbnail. |
| Lunch item | Leave out the image; text only. |

Implementation: one `<SmartImage>` that takes `fallback` (a variant name or a render function) and switches to the fallback on `onError`.

### 5.5 Skeleton (public)

Only for client-rendered routes. That means `/announcements/:slug` when the item is newer than the build, and the admin preview.
- Mint `#E3EFE6` bars at text heights: one H1 bar at 60% width, 3 body bars at 100%, 92% and 70%.
- Shimmer as in §2.6.
- `aria-busy="true"` on the region, with a visually hidden "Loading".

### 5.6 Error block (public, client-only routes)

- **Title:** "We couldn't load this page"
- **Text:** "Please check your connection and try again. If it keeps happening, contact the school office."
- **Actions:** "Try again" (primary button) and "Go to the home page" (`.more` link).
- Same container as the Empty note, using the `warning` palette.

### 5.7 Muted past items

Past events on the Calendar page:
- text in `muted`, no bold on the date
- a visually hidden "(past)" for screen readers
- they stay in their month block

---

## 6. Public site: edge-case matrix, page by page

### 6.1 Promised sections (never hidden)

These sections are linked from the menu, footer, quick links or a button. When empty they show an **Empty note**. Every other section is **optional** and is hidden when empty: heading, intro and background band all go.

| Page | Promised sections (anchor) |
|---|---|
| About | `#why`, `#leadership`, `#history`, `#principles` |
| Academics | `#elementary`, `#high`, `#courses`, `#day` |
| Stingers | `#teams`, `#honours`, `#join` |
| Calendar | `#events`, `#terms`, `#holidays` |
| Resources | `#uniforms`, `#books`, `#lunch`, `#fees`, `#forms` |
| Announcements | the whole list page |
| Admissions | the page head and the "How to apply" area |

**Background bands:**
- When an optional section between two coloured sections is hidden, the remaining sections keep their own backgrounds.
- **Avoid two adjacent sections with the same background.** If hiding a section would put two mint or two grey bands next to each other, render the second one white. Implement this as a small "alternate backgrounds" helper on each page, rather than hard-coded classes.

### 6.2 Global: header, footer, metadata

| Condition | Behaviour |
|---|---|
| School phone missing | Leave out the phone from the top bar, footer and Contact page. |
| Email missing | Same for email. |
| Phone **and** email missing | The top bar shows only the location and its two links. Contact page details show the address and hours only. If all details are missing, the Contact page shows the form only, with the Empty note "Contact details coming soon". |
| Facebook URL missing | Leave out the Facebook link everywhere. The footer Contact column then has 2 items. |
| Crest missing | The wordmark shows alone. The footer shows the wordmark alone. |
| Motto missing | The footer base shows only the copyright. |
| School not found (bad slug or hostname, Phase 2 multi-school) | A minimal page: "This school website isn't set up yet." with no school branding. HTTP 404. |
| Live database unreachable | Built content stays. No message to visitors. Console warning only. |
| JavaScript disabled | All pre-rendered content readable. Dropdowns degrade: the parent items are links to the section's main page. The mobile menu uses `<details>`, so it works without JavaScript. The contact form posts normally to `/api/contact` and the function redirects to `/contact?sent=1`. |
| Announcements nav item (Phase 2) | "Announcements" is added to the Events dropdown and the mobile menu. **It is always shown**, even with zero announcements: the page has its own empty state. |

### 6.3 Home

| Section | Condition | Behaviour |
|---|---|---|
| Notice strip | No pinned visible announcement | Not rendered. |
| | More than one pinned | Show the most recent `publish_at` only. |
| | Pinned item expires while the page is open | The client re-check on hydration removes it. A page that stays open is fine to keep showing it. |
| Hero | No image or image fails | Fallback hero (§5.3). |
| | Theme missing | Fallback text (§5.3). |
| | Theme very long (>60 characters) | The title wraps. At ≤960px it drops to 32px if longer than 40 characters. Max-width 12em still applies. |
| Quick links | Always 4, fixed in code. | Labels come from `page_content`. If a sub-label is empty, show the label alone. |
| Intro | Text missing | Hide the section. |
| Student leadership | 0 visible students (no consent, wrong year, none added) | Hide the section entirely. |
| | 1–3 students | Grid keeps 4 columns on desktop and 2 on mobile; items align left. |
| | 5–8 students | Second row. Above 8, show the first 8 by `sort_order`. |
| Principal's welcome | No person with role `principal`, **or** welcome text empty | Hide the section. |
| | Principal has no photo | Use the 5/7 layout without the photo column: the text spans full width. The "Meet our leadership team" link remains. |
| Life at Sunland | Mosaic images missing | Variants in §5.4. 0 images: hide. |
| Admissions teaser | Text missing | Hide the left half. The right half ("Coming up") becomes full width. |
| Coming up | 0 upcoming events | Show "No upcoming events have been posted yet." in muted text in place of the list, and keep the "Full calendar" link. |
| | 1–2 events | Show those. |
| | Event has no time (all-day) | Show the date and title only. |
| | Event is happening today | Prefix with a "Today" label (600 weight, accent-dark `#6B5A2E`). |
| | **Both** halves empty | Hide the whole band. |

### 6.4 About

| Section | Condition | Behaviour |
|---|---|---|
| Page head quote | Watchword missing | Use the 12-column head without the quote. |
| Wide photo | Missing | Hide (§5.4). |
| Why families choose (`#why`) | 0 reasons | Empty note: "More about Sunland coming soon". |
| Leadership (`#leadership`) | 0 staff | Empty note: "Our leadership team will be listed here soon." |
| | Staff without photo | Initials tile (§5.4). |
| | Display title long | Wraps under the name. |
| History (`#history`) | 0 items | Empty note. |
| | Year label is a placeholder (`[Year]`) | Show it as is (production) or highlighted (non-production). Sorting puts placeholders first in the order given. |
| Principles (`#principles`) | 0 | Empty note. |
| | 1–2 items | `g3` grid with empty columns (align left). |
| | More than 3 | Wraps to a second row. |

### 6.5 Academics

| Section | Condition | Behaviour |
|---|---|---|
| Elementary / High | Body text missing | Empty note ("Details about our elementary school are coming soon."). |
| | Photo missing | Image-less split (§5.4). |
| | Sub-group list empty | Leave out the list. |
| | Lead teacher text empty | Show the label only. |
| Courses (`#courses`) | 0 columns or 0 rows | Empty note: "The course list is being updated. Contact the office for details." |
| | A cell is empty | Render "—" with `aria-label="Not offered"`. |
| | More than 4 columns | The table scrolls horizontally inside its box. |
| School day (`#day`) | 0 timetable rows | Empty note. Notes still show if present. |

### 6.6 Admissions

| Section | Condition | Behaviour |
|---|---|---|
| Page head | No application form document | Hide the "Application form" button. "Arrange a visit" stays. |
| How to apply | 0 steps | Empty note: "Call the school office to start an application." with the phone if known. |
| Key dates box | 0 dates | Hide the box. The steps column becomes full width (12 columns). |
| What to bring | 0 items | Hide this half. Fees becomes full width. |
| Fees | 0 fee rows | Show "Contact the office for current fees." in place of the table. The "How to pay" link stays. |
| | **Both** halves empty | Hide the band. |
| Questions | Phone and email both missing | The text becomes "Use our contact form and we'll get back to you." with the "Contact us" link. |

### 6.7 Stingers

| Section | Condition | Behaviour |
|---|---|---|
| Hero photo | Missing | Hide. |
| Honours (`#honours`) | 0 | Empty note: "Our honours list is being updated." |
| Teams (`#teams`) | 0 | Empty note: "Team information for this season is coming soon." |
| | Coach missing | Leave out the "Coach:" line. |
| | No photo | No hover image (§5.4). |
| | 1–2 teams | `g3` grid with empty columns (align left). |
| Joining (`#join`) | Text missing | Empty note with "Contact the office". |
| | Permission form missing | Leave out the download link. |
| | Photo missing | Image-less split. |

### 6.8 Calendar

| Section | Condition | Behaviour |
|---|---|---|
| Download button | No calendar document | Hide the button. |
| Term dates (`#terms`) | 0 terms for the current year | Empty note: "Term dates for 2026–27 will be posted soon." |
| | Mid-term note empty | Show "—". |
| Events (`#events`) | 0 events in the current school year (excluding holidays) | Empty note: "Events for this school year haven't been posted yet." |
| | Only past events | Show them muted. Above the grid, add a muted line: "There are no upcoming events posted at the moment." |
| | A month has no events | No block for that month. Months appear in chronological school-year order (Aug→Jul). Months that have fully passed are muted. |
| | An event spans months | Listed under its start month with the range ("Mon 30 Nov to Fri 4 Dec"). |
| | TBC events | Under `month_hint`, sorted after dated events in that month. |
| | More than 10 events in a month | Show all; the block grows. |
| Holidays (`#holidays`) | 0 | Empty note: "Public holidays for this year will be listed soon." |
| | A holiday falls on a weekend | Show it anyway, as written. |

### 6.9 Parent resources

| Section | Condition | Behaviour |
|---|---|---|
| Uniforms (`#uniforms`) | 0 groups | Empty note: "Uniform details for this year will be posted soon." plus a guide link if a uniform guide document exists. The supplier note is hidden. |
| | Group with 0 options | Show the label and rules. The images column shows nothing; the rules column spans full width. |
| | Group with 1–3 options | The grid keeps its option width and aligns left. |
| | Group with 6+ options | Wraps onto more rows (4 per row on desktop, 2 on mobile). |
| | Rules empty | Show the label and images only. |
| | Supplier note empty | Hide the closing row's text. The guide link stays if present. |
| Book lists (`#books`) | 0 book lists for the current year | Empty note: "Book lists for 2026–27 will be posted before the start of term." |
| | Some grades missing | List only the grades that exist (no gaps, no "coming soon"). |
| | Several files for one grade | List each, using its `name`. |
| Lunch (`#lunch`) | No published current week | The menu area shows the Empty note "This week's menu hasn't been posted yet." plus the term lunch PDF link if one exists. Price and allergy text still show. |
| | Weekend | Next week if published ("Next week's menu"), otherwise last week ("Last week's menu"). The heading always states which week: "Week of Mon 16 Nov". |
| | A day is marked `no_lunch` | Day row: "No lunch" in 600 weight plus the note (e.g. "Public holiday"). |
| | A day has 0 items and is not `no_lunch` | "Menu to be confirmed" in muted text. |
| | `is_special` item | A small "Special" label (accent-dark text, 13px, 600) after the name. |
| | Price present | Shown after the name, muted ("Macaroni and cheese · $4.50"). |
| | Dietary tags | Small muted text after the item: "Vegetarian, Contains nuts". |
| | Week notes | Shown under the heading in muted text (markdown). |
| | Price and allergy text empty | Hide that paragraph. |
| Fees and payment (`#fees`) | Text and methods empty | Empty note: "Contact the office about fees and payment." |
| Forms (`#forms`) | 0 form documents | Empty note: "Forms are available from the school office." |

### 6.10 Contact

| Condition | Behaviour |
|---|---|
| Map URL missing | Hide the map; no placeholder. |
| Map fails to load | The iframe shows its own error. Add a "View on Google Maps" link under it if the URL can be built from the address. |
| Form: sending | The button reads "Sending…" and is disabled. Fields are read-only. |
| Form: success | Replace the form with a success box (`success` palette): **"Thank you. Your message has been sent."** / "We reply within two school days." / a "Send another message" link. |
| Form: validation error | An inline error under each field, plus a summary at the top ("Please fix 2 fields") that receives focus and links to each field. |
| Form: server or email failure | `danger` box above the button: "Your message couldn't be sent. Please try again, or call the office on {phone}." The values are kept. |
| Form: rate limited | Same box: "You've sent several messages in a short time. Please wait a few minutes and try again." |
| Form: honeypot filled | Show the normal success message (bots must not learn anything). |

### 6.11 Announcements (Phase 2)

| Condition | Behaviour |
|---|---|
| List with 0 visible announcements | Page head plus Empty note: "There are no announcements at the moment." / "Check back soon, or follow us on Facebook." (Facebook link if set). |
| More than 10 | "Older announcements" pagination: `?page=2`, simple Previous / Next links. |
| Item without image | Text only. |
| Item with attachment | A `.dl` link "Download the attachment (PDF, 240 KB)" below the body. |
| Item with external link | A `.more` link "More information" below the body. |
| Detail: slug never existed | 404 page. |
| Detail: expired or archived | A "no longer available" page with HTTP 410: H1 "This announcement is no longer available", text "It may have expired or been removed.", and a link to "See current announcements". |
| Detail: scheduled (future `publish_at`) | Treated as not found (404). |
| Detail: newer than the last build | Client fetch with skeleton (§5.5), then content. Error block on failure. The OG function covers Facebook (`04` §6). |

### 6.12 404 and errors

- **404:** site shell, H1 "We can't find that page", text "It may have moved, or the link may be out of date.", and links to Home, Calendar, Parent resources and Contact.
- **Error boundary** (render crash inside a section): the boundary wraps **each section**, so one broken section never takes down the page. In production the broken section is simply omitted; in development it shows the error.

---

## 7. Admin: layout and navigation

### 7.1 App shell

**Desktop (>960px):**
- **Sidebar**, 248px, white with a right border, fixed:
  - **Top:** crest (32px) + school short name (16/700) + "Admin" (12px, muted). For multi-school users, this area is a **school switcher** button with a chevron.
  - **Navigation groups**, each with a 12px muted group label:
    - **Overview:** Dashboard
    - **News & dates:** Announcements, Events, Term dates
    - **Families:** Lunch menus, Documents, Uniforms
    - **School:** People, Athletics, Admissions, Academics, About, Page text
    - **Manage:** Messages, Users, Settings, Activity
    - **Platform** (platform admin only): Schools
  - Each item: icon + label, 40px tall, 4px radius. The active item has a mint background and primary text, plus a 3px gold left bar. Badges on the right are counts (e.g. Messages unread: a gold pill).
  - **Bottom:** "View website ↗" (opens the public site in a new tab), then a user block: initials avatar, name, role label, and a menu with "Your profile", "Help" and "Sign out".
  - **Scrolling:** the sidebar is three stacked regions, full viewport height (`100dvh`):
    1. the **header** (crest and school switcher), pinned
    2. the **navigation**, the only part that scrolls (`overflow-y: auto`, `overscroll-behavior: contain`, so scrolling the menu never scrolls the page)
    3. the **footer** (View website and the user block), pinned

    The sidebar itself never scrolls. When the menu is scrolled, a soft 8px shadow appears at the top and bottom edges of the navigation, so it's clear there is more. Keep the active item in view on page load (`scrollIntoView({ block: 'nearest' })`).
  - **Mobile drawer:** same three regions. The drawer header has a close button, and only the menu scrolls.
- **Top bar** in the content area, 64px:
  - left: breadcrumb (`Lunch menus / Week of Mon 16 Nov`)
  - right: global status (offline or saving indicator)
- **Content:** max-width 1120px, padding 32px, background `#F3F5F4` (grey). Cards are white.

**Mobile (≤960px):**
- **Top bar** 56px: menu button (opens the sidebar as a left drawer, 86vw, max 320px), page title (truncated with an ellipsis), and a primary "+" action on list screens.
- **Bottom navigation is not used.** There are too many sections, and staff use one or two.
- Instead, the **Dashboard shows the user's sections as large tiles**.
- **Content:** padding 16px. Cards go full-bleed with no side borders.
- **Forms:** the sticky action bar sits at the bottom (§8.10).

### 7.2 Page patterns

Every screen is one of four patterns:

| Pattern | Used for | Structure |
|---|---|---|
| **List** | Events, announcements, documents, people, teams, honours, messages, users, activity | Page header (title, count, primary action) → filter bar → list/table → pagination |
| **Edit** | Any single item | Page header (title, status badge, visibility sentence) → form in cards → sticky action bar |
| **Board** | Lunch week, uniforms (groups and options), course table, admissions (4 lists), about (3 lists) | Page header → editable structured layout with inline add, reorder and remove → sticky action bar |
| **Settings** | School settings, page text, profile | Header → grouped cards, each saved independently or with one save |

### 7.3 Navigation rules

- **Navigation shows only sections the user can edit (§9).** Empty groups are hidden.
- **Unsaved changes:** leaving an edit screen with unsaved changes opens the dialog "Leave without saving? Your changes to '{title}' will be lost." with actions "Stay" (primary) and "Leave" (secondary, danger text).
  - The browser `beforeunload` prompt is also enabled.
- **Deep links work.** Every list filter and tab is in the URL query (`?status=draft&tab=past`), so staff can bookmark.

---

## 8. Admin: component library

Each component lists its **states**. All of them need hover, focus-visible (3px gold outline, 2px offset) and disabled styles.

### 8.1 Buttons

| Variant | Look | Use |
|---|---|---|
| Primary | Fill `--color-primary`, white text | One per view: Publish, Save, Add |
| Secondary | White, 1px primary border, primary text | Save draft, Preview, Cancel |
| Tertiary | Text only, primary, underline on hover | Low-emphasis: "Clear filters" |
| Danger | Fill danger | Confirm delete, inside dialogs only |
| Danger-quiet | Text, danger colour | "Delete" entry in overflow menus |

- **Sizes:** 40px tall on desktop, 44px on mobile, padding 0 16px, 14px/600 text. An optional leading icon at 18px.
- **Loading:** the label stays, with a 16px spinner replacing the leading icon, `aria-busy`, disabled. The width does not change.
- **Disabled:** 45% opacity, `cursor: not-allowed`. If disabled for a content reason, a reason line in help text sits **next to it**, not only in a tooltip.

### 8.2 Status badge

A pill, 22px tall, 12/600, padding 0 8px, with a 6px dot in front.

| Status | Palette | Text |
|---|---|---|
| Draft | neutral | Draft |
| Published | success | Published |
| Scheduled | info | Scheduled |
| Expired | neutral | Expired |
| Past (events) | neutral | Past |
| Archived | neutral, outline only | Archived |
| Hidden (events) | neutral | Hidden |
| Needs consent | warning | Needs consent |
| Needs attention | warning | e.g. "Missing description" |
| Pinned | info, with pin icon | Pinned |

An item can show at most **two** badges: lifecycle + one flag.

### 8.3 Visibility sentence

A line under the title on every edit screen and in list rows on mobile. It is generated by one helper:

| Situation | Sentence |
|---|---|
| Draft | "Not on the website. Only staff can see this." |
| Published, no end | "Live on the website." |
| Published, with expiry | "Live on the website until Fri 20 Nov." |
| Scheduled | "Will appear on the website on Mon 23 Nov at 7:00 am." |
| Expired | "Expired on Fri 20 Nov. No longer on the website." |
| Past event | "This event has passed. It still shows on the calendar for this school year." |
| Hidden event | "Hidden. It won't appear on the website." |
| Archived | "Archived. Not on the website." |
| Student without consent | "Can't be published until parental consent is recorded." |

### 8.4 Form fields

**Anatomy, top to bottom:**
1. label (14/600)
2. optional "(optional)" suffix in muted text (required fields are the default, not starred)
3. help text (13px muted)
4. control
5. error text (13px danger, with an icon)

**Controls:**
- **Size:** 44px tall, 16px text, 4px radius, 1px `#93A39A` border.
- **Focus:** 2px gold outline and primary border.
- **Error:** danger border and a light danger background tint. `aria-invalid`, with the error linked by `aria-describedby`.
- **Read-only:** grey background, no border change.

**Field types:**

| Type | Notes |
|---|---|
| Text, textarea | Character counter appears in the last 20% of any max length. |
| Slug | Shows the full URL preview ("sunlandbaptist.com/announcements/**sports-day-moved**"). Auto-generated from the title until edited manually; then a "Reset from title" link appears. Collision: "This address is already used by another announcement. Try '…-2'." |
| Date, time, date-time | Native inputs on mobile; a calendar popover on desktop. All are in school time, labelled "(Freeport time)" once per form. The end must be after the start: "The end must be after the start." |
| All-day toggle | Hides the time inputs; keeps the dates. |
| Select | Native on mobile. |
| Multi-select chips | Dietary tags, section editor sections. Free entry allowed for tags. |
| Toggle (switch) | For booleans with immediate meaning in a form (Pinned, Hidden, No lunch). Label on the right, help below. |
| Checkbox | For confirmations (consent). |
| Number / money | Prefix "$", 2 decimals on blur. |
| Markdown | §8.6 |
| Image | §8.7 |
| File | §8.8 |
| Sortable list | §8.9 |
| Person picker | Searchable combobox of staff. "Or type a name" fallback (for `coach_name`). |

**Validation timing:**
- validate a field on blur, and re-validate on change once it has been touched
- validate everything on Save or Publish
- on submit with errors: scroll to the first error, focus it, and show the error summary card at the top: "Please fix 2 things before publishing", with links to each field

### 8.5 Error summary card

`danger` palette card at the top of a form. Title, then a list of links to the fields. It receives focus after a failed submit.

### 8.6 Markdown editor

- **Toolbar:** Bold, Italic, Link, Bulleted list, Numbered list, Heading (H3/H4 only).
- **Tabs:** "Write" and "Preview". On desktop ≥1280px, side-by-side.
- **Link dialog:** URL + text. Validates `https://` or `mailto:`/`tel:`. A relative link (`/calendar`) is allowed.
- **Paste from Word or Google Docs:** strip formatting to the allowed elements.
- **Minimum height** 160px, auto-grows to 480px, then scrolls.
- **Empty optional field:** the preview tab shows "Nothing to preview".

### 8.7 Image field

States:

1. **Empty:** a dashed `#A9B6AE` drop zone at the aspect ratio of where the image is used (e.g. 4:5 for portraits). Shows an image icon, "Drag a photo here or **choose a file**" and "JPG, PNG or WebP. Large photos are resized automatically." The whole zone is a button. On mobile it opens the camera or library picker.
2. **Processing:** the zone shows the local preview dimmed, with a progress bar and "Resizing…" then "Uploading 62%". A **Cancel** button is available.
3. **Filled:**
   - preview at the correct aspect ratio, with the focal point applied
   - below it: **Description (alt text)**, required, with help text: "Describe what's in the photo for people who can't see it, e.g. 'Girls volleyball team holding a trophy'."
   - actions: "Replace", "Set focus point", "Remove"
4. **Set focus point:** a dialog with the full image; click or tap places a crosshair. Live previews show the result at the crops in use (e.g. 16:9 hero + 1:1 mosaic). "Done" saves `image_position`.
5. **Errors (danger text under the zone; the previous image is kept):**

| Problem | Message |
|---|---|
| Wrong type | "That file isn't a photo. Use JPG, PNG or WebP." |
| HEIC that the browser can't decode | "This photo format isn't supported by your browser. On iPhone, set Camera → Formats → Most Compatible, or send the photo to yourself and try again." |
| Too small | Warning only: "This photo is small (640 × 480) and may look blurry on large screens." |
| Upload failed | "Upload failed. Check your connection and try again." with a Retry button |
| Storage full | §12.4 |

- **Decorative toggle:** only for team background images. "This image is decorative (no description needed)".

### 8.8 File field (documents)

- **Empty:** drop zone, "Drag a PDF here or choose a file", "PDF, up to 10 MB".
- **Uploading:** filename, progress bar, Cancel.
- **Filled:** PDF icon, filename, size, "Open" (new tab), "Replace file", "Remove".
  - Help text: "Replacing the file keeps the same link, so pages and posts that link to it stay correct."
- **Errors:**

| Problem | Message |
|---|---|
| Not a PDF | "Only PDF files can be uploaded. In Word or Google Docs, use File → Download → PDF." |
| Over 10 MB | "This file is 14.2 MB. The limit is 10 MB. Try 'Reduce file size' when saving the PDF." |
| Failed | Retry, as for images |

### 8.9 Sortable list (repeater)

Used for steps, dates, fees, reasons, principles, history, uniform options, timetable rows, course rows and people ordering.

- **Each row:** drag handle (left), content (inline fields or a summary), and an overflow menu (Move up, Move down, Duplicate, Remove).
  - **Keyboard and screen readers:** the Move up/down menu items are the accessible alternative to dragging. Announce "Moved to position 2 of 5".
- **Add:** an "Add {item}" tertiary button with a plus icon, under the list. The new row appears and its first field is focused.
- **Remove:** inline, no dialog. An undo toast ("Step removed. **Undo**") stays for 6s. The row is actually removed on save.
- **Empty list:** a dashed box inside the card, "No {items} yet", and the Add button.
- **Limits:** a soft warning above 12 items ("Long lists are harder for parents to read").

### 8.10 Sticky action bar (edit and board screens)

- Pinned to the bottom of the content area, white, with a top border and the sticky shadow. 64px tall (72px on mobile, with safe-area padding).
- **Left:** save status:
  - "All changes saved" (success dot)
  - "Unsaved changes" (warning dot)
  - "Saving…"
  - "Draft saved on this device 2 min ago" (local autosave)
- **Right, by status:**

| Item status | Actions (right to left: primary last) |
|---|---|
| New | Preview · Save draft · **Publish** |
| Draft | Preview · Save draft · **Publish** |
| Published, no changes | Preview · Overflow (Archive, Delete) · **Saved** (disabled state of Save) |
| Published, changed | Preview · **Update website** |
| Scheduled | Preview · Save · **Publish now** |
| Archived | **Restore as draft** |

- **Mobile:** the primary button fills the remaining width; secondary actions go into a "More" overflow sheet. Preview is always visible as an icon button.
- **Delete** lives only in the overflow menu, and only for school admins.

### 8.11 Data list / table

**Desktop table:**
- header row 13/600 muted, rows 56px, hover row tint `#F7F9F8`
- the first column is the title link; meta columns follow; a status badge column; a right-aligned overflow menu
- clicking anywhere on a row opens the item

**Mobile:** each row becomes a card: title (16/600), meta line (13px muted), badges, chevron. No tables.

**Filter bar:**
- search input (debounced 250ms, with a clear ✕)
- status segmented control (All · Draft · Published · Scheduled · Archived, counts in brackets)
- section-specific filters (event category, document type, people category)
- "Clear filters" when any filter is active

**Selection and bulk actions:** none in this scope. Keep it simple.

**Pagination:** "Showing 1–25 of 132" plus Previous / Next and page numbers on desktop. "Load more" on mobile.

**States:**

| State | Look |
|---|---|
| Loading | 6 skeleton rows |
| Empty (no items at all) | §8.14 |
| No results (filters active) | "No {items} match your filters." plus "Clear filters" |
| Error | Inline error block with "Try again" |

### 8.12 Toasts

- Bottom-centre on mobile, bottom-right on desktop. Max width 420px. Stacks up to 3.
- **Kinds:**

| Kind | Duration | Examples |
|---|---|---|
| Success | 4s | "Published. It's now live on the website." |
| Info | 4s | "Draft saved." |
| Undo | 6s, with an **Undo** action | "Event archived. Undo" |
| Error | Stays until dismissed, with a ✕ | Network failure |

- Toasts never carry the only copy of important information. Errors that block work appear inline too.
- Announced with `role="status"` (success, info) or `role="alert"` (error).

### 8.13 Banners (page-level)

Full-width bars at the top of the content area, using the semantic palettes.

| Banner | Palette | When |
|---|---|---|
| Offline | warning | Connection lost |
| Session expiring | warning | 5 minutes before expiry, with "Stay signed in" |
| Storage | warning or danger | 80% (warning), 95% (danger) of the storage limit, school admin only |
| Conflict | warning | Someone else saved this item after you opened it (§12.3) |
| Read-only | info | The user can view but not edit (activity, messages for editors) |
| Year rollover due | info | After 15 August, if the current school year is still last year: "Start the 2027–28 school year" (school admin) |

### 8.14 Empty states (admin)

The structure is the same everywhere: a centred card inside the content area.
1. A 48px icon in a 72px mint circle (the section icon)
2. Title (19/700)
3. 1–2 lines of explanation
4. Primary action button
5. Optional secondary link ("Copy last week's menu", "Learn how")

Copy for every section is in §13.2. First-run variants (a brand-new school) add a sentence about what the public site shows meanwhile, e.g. "Until you add one, the Lunch section on the website says the menu hasn't been posted yet."

### 8.15 Dialogs

- Centred, max-width 480px. On mobile, a bottom sheet.
- Structure: title, text, actions right-aligned (cancel left of confirm). Focus is trapped. Escape cancels.
- **Destructive dialogs:** the confirm button uses the danger variant and names the action ("Delete event").
  - Deleting anything published, or a user, also requires typing the item name for:
    - school deletion (platform)
    - removing the last admin (impossible; see §9.4)
- The full list of dialogs is in §12.5.

### 8.16 Skeletons (admin)

Grey `#E9EDEB` blocks with 4px radius, matching the final layout:
- lists: rows
- edit screens: label and input bars
- dashboard: tile and card outlines

Show a skeleton only after 150ms (avoid flicker). After 10s, add the text "This is taking longer than usual…" with a "Try again" button.

### 8.17 Tabs and segmented controls

- **Tabs:** text 14/600, 44px tall, with a 3px gold underline on the active tab. Used for Upcoming/Past (events), Staff/Students (people), Write/Preview (markdown).
- **Segmented control:** status filters and preview width (Phone · Tablet · Desktop).

### 8.18 Avatars

Initials on a mint circle, primary text. 32px in lists and 40px in the user menu. No photo uploads for admin users.

---

## 9. Roles, permissions and per-role views

### 9.1 Who's who

| Role | Typical person | Sections | Can publish | Delete | Users | Settings |
|---|---|---|---|---|---|---|
| **Platform admin** | Andrew | All, every school | Yes | Yes | Yes | Yes, plus Platform |
| **School admin** | Principal, office manager | All | Yes | Yes | Yes | Yes |
| **Editor** | Secretary, communications teacher | All content sections | Yes | No (archive only) | No | No |
| **Section editor** | Canteen manager, coach, librarian | Only those assigned | Yes, within their sections | No | No | No |

There is **no separate approver role** in this scope. Anyone who can edit a section can publish in it. This keeps the workflow small. If the school later wants approval, add a `can_publish` flag.

### 9.2 Section keys and what each one unlocks

| Section key | Admin screens |
|---|---|
| `announcements` | Announcements |
| `events` | Events |
| `terms` | Term dates |
| `lunch` | Lunch menus |
| `documents` | Documents |
| `uniforms` | Uniforms |
| `people` | People |
| `athletics` | Athletics (teams and honours) |
| `admissions` | Admissions |
| `academics` | Academics (courses and school day) |
| `about` | About |
| `pages` | Page text |

**Settings-level screens** (school admin only): Settings, Users and the Year rollover action.

**Shared screens:**

| Screen | Who sees it |
|---|---|
| Dashboard | Everyone |
| Messages | School admin and editor |
| Activity | Everyone, limited to the sections they can edit |
| Your profile | Everyone |

**Documents used by other sections:** a section editor for `athletics` who needs to attach the athletics permission form can **pick existing** documents of the relevant type, and **upload** documents only of the types tied to their section:

| Section | Document types |
|---|---|
| lunch | `lunch_menu` |
| athletics | `athletics_form` |
| uniforms | `uniform_guide` |
| admissions | `application_form` |
| events and terms | `calendar` |
| announcements | `announcement_attachment` |

This keeps "Documents" itself for people with the `documents` section.

### 9.3 Permission UI rules

| Situation | UI |
|---|---|
| Section not assigned | Not in navigation, not on Dashboard, not in Activity filters. Direct URL → Forbidden page (§11.25). |
| Action not allowed by role (e.g. delete for an editor) | Not rendered. |
| Action blocked by content (consent, missing alt text, required field) | Rendered disabled, with the reason in help text. |
| Read-only screens (Activity) | Info banner not needed; there are simply no edit controls. |
| Role changes while the user is signed in | On the next navigation or save, the app re-fetches membership. A save to a now-forbidden section fails with: "You no longer have access to Lunch menus. Ask your school admin if this is a mistake." Unsaved input is kept in local autosave. |
| User deactivated while signed in | The next request signs them out to the login screen with the message "Your account has been turned off. Contact your school admin." |

### 9.4 Account edge cases

| Case | Behaviour |
|---|---|
| Signed in but no membership in any school | "No access yet" screen (§11.2) with "Sign out". |
| Membership in 2+ schools (platform admin, or shared staff) | After login, a school picker. The last choice is remembered. The switcher sits in the sidebar header. |
| Last active school admin tries to demote or deactivate themselves | Not possible. Disabled, with the note "Every school needs at least one admin. Make someone else an admin first." |
| School admin deactivates another admin | Allowed if at least one other admin remains. Confirmation dialog. |
| Invite to an email that already has an account | They are added to the school and receive a "You've been added to Sunland Baptist Academy" email. |
| Invite pending for over 7 days | The row shows "Invite expired", with a "Resend invite" action. |
| Section editor with zero sections | Not allowed in the form: "Choose at least one section, or make them an Editor." |

### 9.5 Per-role views

Reference screens: `design-reference/admin/dashboard-*.html`.

**Platform admin (Andrew)**
- **Sidebar:** all groups plus **Platform → Schools**. The school switcher is always visible.
- **Dashboard:** a "Platform" card at the top:
  - number of schools and their plans
  - storage per school (bar)
  - last backup status (green tick / red cross, with time)
  - health ping status
- Below it: the same dashboard as a school admin for the selected school.
- **Extra screens:** Schools list, Create school, School detail (plan, domains, brand colours, crest, danger zone).

**School admin**
- **Sidebar:** all school groups, including Manage (Messages, Users, Settings, Activity).
- **Dashboard:**
  1. **Needs attention** (only if anything applies, max 5 items, each with a link):
     - next week's lunch menu not posted (from Thursday)
     - drafts older than 7 days
     - students needing consent
     - items missing photo descriptions
     - unread messages
     - storage above 80%
     - year rollover due
  2. **Quick actions:** "Post an announcement", "Add an event", "This week's lunch", "Upload a document". Only actions for sections the user has.
  3. **Coming up:** next 5 events (with status).
  4. **On the website now:** pinned announcement, current lunch week status, counts of published items.
  5. **Recent activity:** last 8 changes by anyone.
- **Empty school (first run):** Dashboard replaced by a **Getting started checklist**:
  1. School details
  2. Theme of the year
  3. Term dates
  4. Add staff
  5. This week's lunch
  6. Upload book lists
  7. Invite your team

  Each item ticks off automatically when its data exists. A progress bar shows "3 of 7 done". "Hide checklist" shows the normal dashboard.

**Editor**
- **Sidebar:** all content sections plus Messages and Activity. No Users and no Settings.
- **Dashboard:** like the school admin's, without storage, user and rollover items.

**Section editor**
- **Sidebar:** only their sections (often 1–3) plus Activity. Group labels are hidden when there are fewer than 4 items (a flat list).
- **Dashboard** focused on their work:
  - **Canteen (lunch only):** a big "This week" card showing the Mon–Fri summary and status, with "Edit this week". A "Next week" card: status and "Copy this week to next week" (if missing). Recent lunch activity.
  - **Coach (athletics + events):** Teams summary, upcoming athletics events (filtered by category `athletics`), honours count, quick actions "Add an event", "Add an honour".
  - **Generic** (any other combination): one card per section with its count, drafts and an "Open" link.
- When a section editor has exactly **one** section, sign-in lands directly on that section's main screen. The dashboard is still reachable from the sidebar.

---

## 10. Content lifecycle and status

### 10.1 Stored vs derived status

- **Stored:** `draft | published | archived`.
- **Derived (computed, never stored):**
  - **Scheduled:** published with a future `publish_at` (announcements)
  - **Expired:** published, past `expires_at` (announcements)
  - **Past:** published, ended (events)
  - **Hidden:** published, `hidden = true` (events)
  - **Needs consent:** student without consent

### 10.2 State transitions and actions

```
          Save draft            Publish
 (new) ───────────────► Draft ────────────► Published ──┐
   │                     ▲  ▲                 │   ▲      │ (edit + "Update website")
   └──── Publish ────────┼──┼─────────────────┘   └──────┘
                         │  │   Archive            
                         │  └──────────── Archived
                         │   Restore as draft  
                         └─ Unpublish (overflow) from Published
```

- **Unpublish** (overflow menu on published items) returns the item to Draft.
  - Confirm: "Unpublish '{title}'? It will be removed from the website but kept as a draft."
- **Archive** is offered on published and draft items. Archived items are hidden from lists by default (shown with the "Archived" filter).
- **Delete** (school admin only) is offered on draft and archived items. Deleting a published item requires unpublishing or archiving first; the menu shows "Archive before deleting".

### 10.3 Publish validation

Publishing runs all field validation **plus** these content rules. Each failed rule shows in the error summary.

| Content | Rule |
|---|---|
| Any item with an image | Image description required (unless marked decorative). |
| Student | Consent recorded, school year set. |
| Announcement | Title, body and slug unique. Expiry after publish time. |
| Event | Start set; end after start. |
| Lunch week | At least one day has items **or** is marked No lunch. Otherwise: "Add at least one meal, or mark days as No lunch." |
| Document | File present. |
| Uniform group | Label present. Every option with an image has a description. |
| Page text | Heading or body present for required blocks (marked in the section schema). |

### 10.4 Local autosave

- Edit screens autosave to `localStorage` every 5s after a change, keyed by user, table and id.
- When reopening an item with a newer local draft than the server version, show a banner:
  - "You have unsaved changes from Tue 17 Nov, 3:12 pm on this device."
  - Actions: **Restore them** / Discard
- Cleared on a successful save.

---

## 11. Admin: screen specifications

Each screen follows a pattern from §7.2. Only the specifics are listed. Fields come from `supabase/schema.sql`; labels are given here.

### 11.1 Login

- A centred card (400px) on a grey background: crest (56px), school name, "Staff sign in".
- **Default:** Email, Password, "Sign in" (primary, full width), "Forgot password?", then a divider and "Email me a sign-in link" (secondary).
- **States:**

| State | Message |
|---|---|
| Wrong credentials | (danger, above the form) "That email and password don't match. Try again or use a sign-in link." No hint about which one is wrong. |
| Too many attempts | "Too many attempts. Wait a few minutes, or use a sign-in link." |
| Magic link sent | The card swaps to "Check your email. We sent a sign-in link to **{email}**. It expires in 1 hour." plus "Use a different email". |
| Link expired or used | "This sign-in link has expired. Request a new one." with the email prefilled |
| Reset password | Email, then "If an account exists for {email}, we've sent a reset link." (Same message either way.) |
| Set new password | New password + confirm. Minimum 10 characters, with a strength hint. "Password updated. You're signed in." |
| Invite accepted (first visit) | "Welcome to Sunland Baptist Academy. Set a password to finish." with Name + Password |

- The page title and crest come from the school resolved by domain. On a platform domain, show the platform name.

### 11.2 No access

A card: "You don't have access yet". Text: "Your account ({email}) isn't linked to a school. Ask your school admin to invite you." Button: "Sign out".

### 11.3 Dashboard

See §9.5 for each role. **Card states:**
- each card loads independently, with its own skeleton
- a failed card shows "Couldn't load this. **Try again**" inside itself
- cards with nothing to show are hidden, **except** "Coming up", which shows "No upcoming events. **Add an event**"

### 11.4 Announcements: list

- **Columns:** Title (with a Pinned badge), Status, Visible from → to, Updated (relative, plus by whom).
- **Default filter:** "Current" (published and visible, scheduled, drafts). The other filters are Expired and Archived.
- **Empty:** §13.2.

### 11.5 Announcement: edit

- **Card "Announcement":** Title, Address (slug), Body (markdown).
- **Card "When it shows":**
  - "Show from" (date-time, default now, help: "Choose a future time to schedule it")
  - "Remove automatically on" (optional date-time, help: "Leave empty to keep it until you archive it")
  - "Pin to the home page" toggle, with help: "Pinned announcements appear in a strip at the top of the home page. Only the newest pinned one shows."
  - If another announcement is pinned, a warning note: "'{other}' is pinned too. This one will replace it on the home page while both are live."
- **Card "Extras":** Photo (16:9 preview), Link (URL + "More information" label preview), Attachment (pick an existing document or upload).
- **Card "Share" (published only):**
  - "Share to Facebook" (secondary, with icon) opens the Facebook share dialog in a popup (`04` §6)
  - help: "Facebook will show the title, the first lines and the photo. Choose to post as the school's Page in the window that opens."
  - When the item is draft or scheduled: disabled, with "Publish first to share it."
  - If the popup is blocked: inline "Your browser blocked the Facebook window. **Copy link** instead." The copy link is always available.
  - After an edit to an already-shared announcement: a note "Changed after sharing? Facebook may show the old preview for a while."

### 11.6 Events: list

- **Tabs:** Upcoming (default) · Past this year · All.
- **Grouped by month headings.** Row: date block (DAY 12 / NOV), title, time or "All day", category chip, status.
- **Filter:** category.
- **Empty upcoming:** "No upcoming events" plus "Add an event". If past events exist: a link "See past events".

### 11.7 Event: edit

- **Card "Event":** Title, Category (select with colour chips: School, Athletics, Chapel, Holiday, Exam, Other), Place (optional), Description (markdown, optional).
- **Card "Date and time":** All-day toggle, Starts (date + time), Ends (optional; "Add end time" link reveals it). Shows a preview sentence: "Thu 12 Nov, 3:00 to 6:00 pm".
  - **Edge:** start in the past on a new event: warning "This date has passed. It will show as a past event."
- **Card "Visibility":** "Hide from the website" toggle (help: "Keep it in the admin without showing it").
- **Card "Photo"** (optional).
- **Duplicate** in the overflow menu creates a draft copy with "(copy)" appended. Useful for repeating events.

### 11.8 Term dates

- **Board pattern.** A school year selector at the top (current year default; an "Add 2027–28" option).
- A table of terms: Name, Begins, Ends, Mid-term note. Rows can be added, reordered and removed.
- "Copy from 2025–26" creates rows with names but blank dates.
- **Validation:**
  - begins before ends
  - terms must not overlap (warning, not an error)
- **Empty year:** "No term dates for 2026–27 yet" with "Add a term" / "Copy last year's terms".

### 11.9 Lunch menus

**Week picker header:** "◀ Week of Mon 16 Nov ▶", a "This week" button, and a status badge for the shown week. A date picker allows Mondays only (other days are disabled).

**Board:** 5 day columns on desktop (≥1120px). On tablet, 2 columns, then wrap. On mobile, an accordion with one day per panel; today is open by default.
- **Each day:** header (Monday 16 Nov), a "No lunch" toggle (when on, the items are hidden and a Note field appears, e.g. "Public holiday"), then items.
  - **Item row:** name (inline input), kind (select), and a "More" disclosure revealing description, price, special toggle, dietary tags and photo. Drag to reorder within a day. Remove.
  - "Add item" at the bottom of the day.
  - **Empty day:** "No meals added" (muted) plus "Add item".
- **Week card above the board:** Title (optional), Notes (markdown, optional).

**States:**

| Situation | Behaviour |
|---|---|
| Week doesn't exist yet | Empty state: "No menu for the week of Mon 23 Nov". Actions: **Start from last week's menu** (calls `copy_lunch_week`; disabled if the previous week doesn't exist, with the note "There's no menu for the previous week to copy.") and "Start an empty week". |
| Copy target exists | Can't happen from the UI (the button is only offered when the week is missing). The server error maps to "A menu for that week already exists. **Open it**." |
| A holiday from Events falls on a day | Hint on that day: "Fri 25 Dec is Christmas Day. Mark as No lunch?" with a one-tap "Mark No lunch". |
| Week in the past | Read-only view with "Duplicate to a future week". Editing the past is allowed for school admins only (overflow: "Edit anyway"). |
| Published week edited | The action bar shows "Update website". |
| Thursday or later with next week missing | Dashboard "Needs attention" item, plus a banner on this screen when viewing the current week: "Next week's menu isn't ready. **Copy this week to next week**". |

### 11.10 Documents

- **List:** grouped by type, in sections that can be collapsed:

| Type | Display label |
|---|---|
| `book_list` | Book lists |
| `uniform_guide` | Uniform guide |
| `application_form` | Application forms |
| `medical_form` | Medical forms |
| `permission_form` | Permission slips |
| `athletics_form` | Athletics forms |
| `lunch_menu` | Lunch menus |
| `calendar` | Calendars |
| `handbook` | Handbooks |
| `announcement_attachment` | Attachments |
| `other` | Other |

  - Book lists are sub-sorted by grade.
  - **Row:** PDF icon, name, grade, school year, size, status, updated.
- **Filters:** type, school year (default: current + none).
- **Storage meter** at the top for school admins: "Using 312 MB of 1 GB", with a bar that turns warning at 80% and danger at 95%.
- **Edit:** File field, Name, Type, Grade (shown only for book lists; required for them; options Pre-K, Grade 1–12), School year (default current), Description (optional).
- **Used by:** a list of announcements or pages linking to this document, so staff know what replacing or archiving affects. Archiving a used document shows a warning in the dialog.
- **Bulk upload for book lists:** "Upload several" accepts several PDFs, guesses the grade from file names (e.g. "Grade 4" or "G4"), and shows a review table to confirm grades before saving. All are saved as drafts, with "Publish all" in the review.

### 11.11 People

- **Tabs:** Staff · Students.
- **List:** a drag-sortable list (the order on the website). Row: photo or initials, name, label preview ("Senior mistress"), division, status, and a consent badge for students.
- **Filter for students:** school year (default current).
- **Edit (staff):** Honorific (select: Ms., Mrs., Mr., Dr., Rev., Pastor, none), Name, Role, Gender (Female, Male, Prefer not to say), Division, Title shown on the website (prefilled preview of the derived label; editing it sets `display_title`; "Use automatic title" resets it), Photo (4:5 crop guide), Show on website toggle.
  - **Label preview:** "On the website: **Mrs. Chantal Williams**, Senior mistress, elementary school".
- **Edit (student):** Name, Role (Head girl/boy, Deputy, Prefect, shown worded by the selected gender), Gender, School year, Photo.
  - **Card "Parental consent":** checkbox "Parental consent for this student's name and photo on the website is recorded", with a note field ("Form on file, signed by mother, 2 Sep 2026").
  - Help text: "Don't upload consent forms here. Keep them in the school office."
  - Publish is disabled until it is ticked, with the reason shown.
- **Edge cases:**

| Case | Behaviour |
|---|---|
| Changing a student's gender | The role wording updates live in the form. |
| Role principal assigned to a second person | Warning: "{name} is already the principal. The home page shows the first principal in the list." |
| Unticking consent on a published student | Dialog: "Remove consent? This student will be taken off the website immediately." On confirm, the status becomes Draft. |
| A previous year's students | Shown under the year filter, never on the site. The rollover archives them (§11.23). |

### 11.12 Athletics

- **Board, two cards:**
  - **Teams:** a sortable list of rows (photo thumbnail, name, groups, coach). Click to edit in a side panel on desktop or a full screen on mobile, with fields Name, Groups, Coach (person picker or typed name), Photo (decorative toggle default **on**).
  - **Honours:** a sortable list (Year, Title) with inline editing.
- **Empty states** for each card (§13.2).

### 11.13 Uniforms

- **Board:** one card per group (sortable).
  - **Group card:** Label, Rules (markdown), then an option grid (3:5 thumbnails, 4 per row) with an "Add option" tile. Each option: image, caption, description (alt). Drag to reorder.
  - "Add group" under the cards.
- **Page-level fields:** these live in Page text but are surfaced here for convenience: Supplier note, Uniform guide document (pick or upload). "Edit in Page text" link.
- **Empty:** §13.2, with a hint about the website behaviour.

### 11.14 Admissions

**Board, four cards:**
1. How to apply: steps (title + text)
2. Key dates: label + date text
3. What to bring: label + optional note
4. Fees: level + amount + optional note

Plus the application form picker. Each card is a sortable list (§8.9).

**Fees card help:** "Amounts are shown exactly as typed, e.g. '$1,250 per term'."

### 11.15 Academics

- **Courses card:** a grid editor.
  - Column headers are editable inputs with a remove (✕) button. "Add column" is at the end.
  - Rows have a drag handle and inline cell inputs; "Add row".
  - Mobile: one row per card, with a labelled input per column.
  - **Limits:** maximum 5 columns. A warning at more than 4: "Wide tables scroll sideways on phones."
  - **Removing a column** with filled cells opens a dialog: "Remove the 'Grades 10 to 12' column? 8 subjects in this column will be deleted."
- **School day card:** a timetable sortable list (Time, Activity) plus Notes (markdown).

### 11.16 About

Board with three sortable cards: Why families choose Sunland (title + text), Our history (year + text), Principles (title + text).

### 11.17 Page text

- **Left:** a list of pages (Home, About, Academics, Admissions, Stingers, Calendar, Parent resources, Contact).
- **Right:** the blocks of the selected page **in the order they appear on the website**, each as a card named by its location ("Home: Principal's welcome"), with the fields its schema allows (heading, body, image, link labels, mosaic images…).
- **Next to each block:** "See on website" (preview scrolled to that section).
- Blocks cannot be added or removed. Each block has its own Save. A block with an empty required field shows a warning: "Empty. This section is hidden on the website."
- **Home mosaic block:** 5 image slots in the mosaic layout, each with image, description and caption. A note explains the fallback layouts (§5.4).

### 11.18 School settings (school admin)

Cards:
1. **School details:** name (read-only for school admins; editable by the platform admin), short name
2. **Contact:** address, phone, email, office hours, Facebook URL, map (paste a Google Maps embed link; validated as `https://www.google.com/maps/embed?...`, with help text on how to get it)
3. **Theme of the year:** year label, theme text, scripture reference, hero photo with focal point (previews at desktop and mobile hero crops)
4. **Brand:** primary and accent colours, crest and wordmark, with live preview and automatic contrast adjustment (§16.8)
5. **School year:** current school year (select), with "Start a new school year" (§11.23)
6. **Sharing:** default share image

Each card saves independently. Changes go live immediately (there's no draft for settings). Help text at the top: "Changes here appear on the website straight away."

### 11.19 Users (school admin)

- **List:** avatar, name, email, role, sections (chips for section editors), status (Active, Invited, Invite expired, Turned off), last sign-in.
- **Invite** (dialog or side panel): Email, Name (optional), Role (radio cards with one-line descriptions), Sections (checkbox grid, shown only for Section editor), "Send invite".
- **Edit:** change role and sections, "Turn off account" / "Turn on", "Resend invite". The guards from §9.4 apply.
- **Empty** (only you): "It's just you so far" plus "Invite a colleague".

### 11.20 Messages (contact form)

- **List:** unread first, in bold. Columns: From (name + email), Topic chip, first line, received (relative).
- **Detail:** full message with Reply ("Reply by email" opens `mailto:`, with the subject prefilled "Re: your message to Sunland Baptist Academy"), "Mark as handled" / "Mark as unhandled".
- **Filter:** Unhandled (default) · Handled · All.
- **Empty:** "No messages yet. Messages sent from the website's contact page will appear here and in the office inbox."
- **Note:** submissions older than 12 months are deleted automatically (privacy). This is shown as help text.

### 11.21 Activity

- **Read-only list:** "{Name} published 'Sports day moved to Friday' in Announcements · 2 hours ago". Filters: section, person, date range.
- Section editors see only their sections.
- **Empty:** "No activity yet."

### 11.22 Preview

- **Full-screen overlay** (or a new tab, `/admin/preview/:table/:id`):
  - **top toolbar** (dark primary background, white text): "Preview: not visible to the public", the item title, a width switch (Phone 390 · Tablet 768 · Desktop 1440), and "Close preview"
  - **below:** an iframe at the chosen width, centred on grey, rendering the real public page with the draft merged in, scrolled to the relevant section
- **Unsaved changes are included** (passed in memory), so staff can preview before saving.
- **Items with no public page** (e.g. a hidden event): "This item won't appear on the website." with the reason.

### 11.23 Start a new school year (school admin)

A wizard in 4 steps with a progress indicator:
1. **Choose the year:** suggested next year, e.g. 2027–28.
2. **Review what changes:** a checklist with counts, each item untickable:
   - archive 4 student leaders from 2026–27
   - archive 13 book lists from 2026–27
   - copy 3 terms with blank dates
   - keep staff, teams, uniforms, admissions as they are
3. **Theme of the year:** text, reference, hero photo (optional; can skip).
4. **Confirm:** a summary sentence and "Start 2027–28".
   - Afterwards: a success screen with next steps (add term dates, upload book lists, add student leaders).

### 11.24 Platform: Schools (platform admin)

- **List:** name, slug, plan (Tier 1 / Tier 2), domain, users, storage, created.
- **Create school:** name, short name, slug (auto, unique check), plan, primary domain, time zone (default America/Nassau), brand (the Brand card from §16.8 with live preview; pinned overrides available here), crest upload, wordmark lines, first admin email.
- **School detail:** the same fields, plus domains list, and a **danger zone**:
  - "Export all content" (JSON + media ZIP)
  - "Delete school" (typed confirmation of the slug; exports first)

### 11.25 Forbidden and not found (admin)

- **Forbidden:** a card with a lock icon, "You don't have access to this section", "Ask your school admin if you need it.", and "Go to the dashboard".
- **Not found:** "We can't find that item. It may have been deleted." with "Back to {section}".

### 11.26 Your profile

Name, email (read-only; "Ask your school admin to change your email"), change password, and "Sign out of all devices".

---

## 12. Feedback, errors and confirmations

### 12.1 Error types and their UI

| Error | Where | UI |
|---|---|---|
| Field validation | Field | Inline text plus summary card on submit |
| Content rule (publish) | Form | Error summary card |
| Network / offline | Global | Offline banner; failed save keeps the form and shows a toast "Couldn't save. Check your connection. Your changes are kept on this device." with Retry |
| Session expired | Global | A dialog over the form: "Your session has ended. Sign in again to keep working." with an inline password field or "Email me a link". The form state is preserved; after re-auth, retry the save automatically. |
| Permission (RLS refuses) | Form or global | "You don't have permission to do that. Ask your school admin." The form state is kept. |
| Conflict | Form | §12.3 |
| Not found | Page | §11.25 |
| Server / unknown | Inline | "Something went wrong on our side. Please try again." plus an error code in small muted text (for support) |
| Rate limit | Inline | "Too many requests. Wait a moment and try again." |

### 12.2 Error message rules

Say what happened and what to do next, in plain words. No codes in the main text, no blame, no exclamation marks.

### 12.3 Edit conflicts

**Optimistic check:** save sends the `updated_at` the form was loaded with. If the server row is newer:
- Show a warning banner: "{Name} changed this {item} at 3:41 pm, after you opened it."
- Actions:
  - "See their version" opens a read-only side panel with the differences highlighted per field
  - "Keep my changes" overwrites, after confirmation
  - "Discard mine and reload"

### 12.4 Storage limits

| Usage | Behaviour |
|---|---|
| ≥80% | Warning banner for school admins: "Storage is 82% full. Archive or delete old documents and photos to free space." with a "Manage documents" link. |
| ≥95% | Danger banner. Uploads still work. |
| 100% / upload refused | The upload field error: "There isn't enough storage space for this file. Ask your school admin to free up space." School admins see a link to Documents sorted by size. |

### 12.5 Confirmation dialogs (complete list)

| Action | Title | Text | Confirm |
|---|---|---|---|
| Leave with unsaved changes | Leave without saving? | Your changes to "{title}" will be lost. | Leave (danger-quiet) / **Stay** |
| Unpublish | Unpublish "{title}"? | It will be removed from the website but kept as a draft. | Unpublish |
| Archive (in use) | Archive "{title}"? | It's linked from {n} other item(s). Those links will stop working on the website. | Archive |
| Delete | Delete "{title}"? | This can't be undone. | Delete {item} (danger) |
| Remove consent | Remove consent? | {Name} will be taken off the website immediately. | Remove consent |
| Remove course column | Remove the "{heading}" column? | {n} subjects in this column will be deleted. | Remove column |
| Turn off user | Turn off {name}'s account? | They won't be able to sign in. You can turn it back on later. | Turn off account |
| Change own role (admin to editor) | Change your own role? | You'll lose access to Users and Settings. | Change my role |
| Overwrite on conflict | Replace {name}'s changes? | Their changes from 3:41 pm will be lost. | Keep my changes |
| Start new year | Start the 2027–28 school year? | {summary} | Start 2027–28 |
| Delete school (platform) | Delete {school}? | Type **{slug}** to confirm. Content is exported first and removed after 30 days. | Delete school (danger) |

### 12.6 Success feedback

| Action | Toast |
|---|---|
| Save draft | "Draft saved." |
| Publish | "Published. It's now live on the website." Scheduled: "Scheduled for Mon 23 Nov, 7:00 am." |
| Update website | "Website updated." |
| Archive | "Archived. **Undo**" |
| Restore | "Restored as a draft." |
| Invite | "Invite sent to {email}." |
| Copy lunch week | "Copied. Review the menu, then publish it." (then navigate to the new week) |
| The website itself | After publishing, the public static pages catch up within about 5 minutes (`04` §3), but live data is immediate. The toast does **not** mention this. The visibility sentence already says "Live on the website." |

---

## 13. Copy catalogue

The tone is warm, short and specific. "We" is the school on the public site. "You" is the staff member in the admin. Use sentence case everywhere, with no exclamation marks.

### 13.1 Public empty notes

`{school}` = short name, `{phone}` = school phone. Leave out the sentence containing `{phone}` if there is none.

| Section | Title | Text |
|---|---|---|
| About: why | More about Sunland coming soon | Contact the office to arrange a visit. |
| About: leadership | Our leadership team | Staff details will be listed here soon. |
| About: history | Our history | The story of {school} will be added here soon. |
| About: principles | Our principles | This section is being updated. |
| Academics: division | Details coming soon | Contact the office on {phone} to find out more. |
| Academics: courses | Course list being updated | Contact the office for the current list of subjects. |
| Academics: day | School day times | Times for the school day will be posted soon. |
| Admissions: steps | How to apply | Call the school office on {phone} to start an application. |
| Stingers: honours | Honours | Our honours list is being updated. |
| Stingers: teams | Teams | Team information for this season is coming soon. |
| Stingers: join | Joining a team | Speak to the athletics department or the school office. |
| Calendar: terms | Term dates | Term dates for {year} will be posted soon. |
| Calendar: events | Events | Events for this school year haven't been posted yet. |
| Calendar: holidays | Public holidays | Public holidays for this year will be listed soon. |
| Resources: uniforms | Uniform details coming soon | Uniform information for {year} will be posted here. Questions? Contact the office. |
| Resources: books | Book lists coming soon | Book lists for {year} will be posted before the start of term. |
| Resources: lunch week | This week's menu hasn't been posted yet | Please check back soon. |
| Resources: fees | Fees and payment | Contact the office about fees and payment. |
| Resources: forms | Forms | Forms are available from the school office. |
| Announcements | No announcements at the moment | Check back soon, or follow us on Facebook. |
| Contact: details | Contact details coming soon | Use the form and we'll get back to you. |

### 13.2 Admin empty states

| Screen | Title | Text | Primary action | Secondary |
|---|---|---|---|---|
| Announcements | No announcements yet | Post news for families, like a change of date or a reminder. You can share it to Facebook in one step. | Post an announcement | — |
| Events | No upcoming events | Add school events, games and exams. The next three show on the home page. | Add an event | See past events (if any) |
| Term dates | No term dates for {year} | Add the start and end of each term. | Add a term | Copy last year's terms |
| Lunch (week) | No menu for the week of {date} | Until you add one, the website says this week's menu hasn't been posted yet. | Start from last week's menu | Start an empty week |
| Documents | No documents yet | Upload book lists, forms and guides as PDFs. Parents download them from the website. | Upload a document | Upload several book lists |
| Uniforms | No uniform groups yet | Add a group for each set of grades, like "Pre-K to Grade 3", with photos of each option. | Add a group | — |
| People: staff | No staff added yet | Add your leadership team. They appear on the About page. | Add a staff member | — |
| People: students | No student leaders for {year} | Add the head girl, head boy and prefects. You'll need to confirm parental consent before they appear on the website. | Add a student | — |
| Athletics: teams | No teams yet | Add each sport with a photo. | Add a team | — |
| Athletics: honours | No honours yet | List championships and achievements, newest first. | Add an honour | — |
| Admissions lists | No {items} yet | — | Add {item} | — |
| Messages | No messages yet | Messages from the website's contact form will appear here. | — | — |
| Users | It's just you so far | Invite colleagues to help keep the website up to date. | Invite a colleague | — |
| Activity | No activity yet | Changes made by your team will be listed here. | — | — |
| Search, no results | No {items} match your search | Try a different word or clear the filters. | Clear filters | — |

### 13.3 Labels (fixed vocabulary)

| Use | Not |
|---|---|
| Publish | Go live, push |
| Update website | Republish, save changes (for published items) |
| Save draft | Save (for drafts) |
| Archive | Trash, hide |
| Website | Site, frontend, public page |
| Description (for alt text) | Alt text, alt tag |
| Turn off account | Deactivate, disable |
| Sign in / Sign out | Log in / Log out |
| Lunch menus | Lunch menu, canteen, cafeteria |
| Student leaders | Prefects (as a section name) |
| School year 2026–27 | 2026/27, 26-27 |

---

## 14. Accessibility (admin additions)

On top of `03` §8:
- Every page has a unique `<title>`: "{Screen} · {School} admin".
- The sidebar is a `nav` with `aria-label="Admin"`. The current item has `aria-current="page"`.
- Drag-and-drop always has keyboard alternatives (§8.9).
- Live regions:
  - save status in the action bar: `aria-live="polite"`
  - toasts (§8.12)
  - upload progress: `aria-valuenow`
- Dialogs: focus trap, return focus to the trigger, `aria-labelledby` pointing to the title.
- Status badges include text. Colour dots are `aria-hidden`.
- Tables use `<th scope>`. Mobile cards are list items with the title as the link and the rest as text.
- Touch targets are at least 44px on mobile, including the drag handles (the visual handle can be smaller; the hit area is 44px).
- Error summaries receive focus.
- Form errors are linked with `aria-describedby`.
- Respects `prefers-reduced-motion`. Support 200% zoom without horizontal scrolling at 1280px width.

---

## 15. Definition of done for any screen

A screen or section is done when:

1. It matches its reference HTML (if one exists) at 390px and 1440px.
2. Every state in §4 is implemented, including empty, loading, error and forbidden, and each one has a test or story.
3. Every edge case listed for it in §6 or §11 is handled.
4. All copy comes from §13 (or follows its rules if new).
5. It passes keyboard-only use and axe with no serious or critical issues.
6. It works with the network throttled to "Slow 3G" and offline (admin).
7. With the school's data completely empty, the public site renders without errors, and every promised section shows its Empty note. **Add a Playwright test that runs against an empty school.**
8. It contains no brand hex values, and it looks right under at least three theme fixtures from §16.6 (Sunland, navy and red, light blue). Add a visual regression run per fixture for key pages.

---

## 16. Theming: every colour comes from the school

The platform is multi-tenant. **No colour is tied to Sunland.** Each school gives one required colour (primary) and one optional colour (accent). Every other colour, on the public site and in the admin, is **derived** from those two by one shared function, and checked for contrast. Sunland's green and gold are simply the first tenant's values.

**Reference implementation:** `design-reference/assets/theme.js` (`deriveTheme`, `validateTheme`, `toCss`). Port it to TypeScript as `src/theme/deriveTheme.ts` and keep the same behaviour. The two artifacts include a **School theme** switcher that runs this exact code on every reference screen.

### 16.1 What is themed and what is not

| Themed per school (derived) | Fixed for every school |
|---|---|
| Primary, hover, deep (hero overlay, shadows) | Semantic state colours: success, warning, danger (§2.2). They must mean the same thing everywhere. |
| Accent (underlines, focus outline, step numbers, active nav) plus three readable variants | White page background |
| Brand tints: section background ("mint"), its border, row hover, soft grey section, subtle surface | Typography (Open Sans), spacing, radii, layout |
| Neutrals (text, secondary text, lines, input borders, placeholders, skeletons), very lightly tinted with the brand hue | Reference-label yellow (not part of the product) |
| Text on primary (top bar, hero subtitle, footer text and base line) | Photos |

**Per school but not colours:** crest image, wordmark line one and line two, default share image, hero image.

### 16.2 Inputs (stored on `schools`)

| Field | Required | Notes |
|---|---|---|
| `brand_primary` | Yes | Hex. "The main colour of your crest or uniform." |
| `brand_accent` | No | Hex. If empty, an accent is derived from the primary (a lighter, livelier tone of the same hue; neutral grey when the primary is near-black or grey). |
| `theme_overrides` | No (platform admin only) | JSON of token → hex, to pin exact brand values. Pinned values are still validated (§16.4). Sunland uses this to keep its hand-tuned approved palette. |
| `theme_tokens` | Generated | The full derived token set, stored on save so the build, OG function and emails don't re-derive it. Never edited by hand. |
| `crest_path`, `crest_alt`, `wordmark_line1`, `wordmark_line2` | Line 1 required | The wordmark text in the header and footer. Line 2 is optional; if empty, the wordmark is one line. |

### 16.3 The derivation (summary of `theme.js`)

The work is done in **OKLCH**, so lightness changes look even across hues. Hue (H) and chroma (C) are taken from the primary.

1. **Brand tints** (hue only, so they come first):

| Token | Lightness / chroma |
|---|---|
| `--color-tint-1` | L 0.945, C min(0.3·C, 0.035) |
| `--color-tint-1-border` | L 0.90 |
| `--color-tint-hover` | L 0.978 |
| `--color-tint-2` (soft grey) | L 0.967, near-zero chroma |
| `--color-surface-subtle` | L 0.985 |

2. **Primary:** darken (lower L, same hue and chroma) until it reaches **4.5:1** with white **and** with both tints. Then:
   - `--color-primary-hover` = L − 0.07
   - `--color-primary-deep` = L × 0.72 (hero overlay and shadows; exposed as `-rgb` triplets for `rgb(var(--color-primary-deep-rgb) / .82)`)
3. **Neutrals**, chroma min(0.15·C, 0.014), each darkened until it passes:

| Token | Starts at | Must reach |
|---|---|---|
| ink | L 0.235 | 7:1 on white, tint and grey |
| ink-2 | L 0.38 | 7:1 |
| muted | L 0.50 | 4.5:1 on white, tint and grey |
| input-border | L 0.70 | 3:1 on white (WCAG 1.4.11) |
| line | L 0.91 | (decorative, no check) |

   Placeholders, skeletons and the toggle-off colour are also derived here.
4. **Text on primary:** `--color-on-primary` is white. `--color-on-primary-soft`, `--color-footer-text` and `--color-footer-base` are light brand tints, lightened until they reach 4.5:1 on the primary.
5. **Accent** (given or derived), in four strengths, all with the accent's hue:

| Token | Use | Must reach |
|---|---|---|
| `--color-accent` | Decorative: focus outline, underlines, step numbers, quote rule, active nav underline | 3:1 on white (darkened if needed) |
| `--color-accent-dark` | Small text on light backgrounds: wordmark line two, "Today", "Special" | 4.5:1 on white, tint and the warning background |
| `--color-accent-light` | Small text on primary: footer headings, wordmark line two in the footer | 4.5:1 on the primary |
| `--color-accent-on-dark` | Focus outline on dark surfaces (top bar, footer) | 3:1 on the primary |

6. **Overrides** (if any) replace derived values, then everything is validated.

The function returns `{ tokens, adjustments, problems }`:
- `adjustments` lists any input colour that had to move, with the reason. `severe: true` means the primary moved by more than 0.15 lightness (e.g. a light blue or yellow).
- `problems` lists failing contrast pairs. It is always empty for derived values, but can be non-empty when overrides are used.

### 16.4 Contrast pairs every theme must pass

`validateTheme` checks all of these. **A theme with problems cannot be saved.** The platform admin sees the failing pairs.

| Foreground | Background | Minimum |
|---|---|---|
| on-primary (white) | primary, primary-hover | 4.5 |
| on-primary-soft, footer-text, footer-base, accent-light | primary | 4.5 |
| accent-on-dark | primary | 3 |
| primary (as heading text) | white, tint-1, tint-2 | 4.5 |
| ink | white | 7 |
| ink-2, muted | white | 4.5 |
| muted | tint-1, tint-2 | 4.5 |
| accent | white | 3 |
| accent-dark | white, tint-1 | 4.5 |
| input-border | white | 3 |
| placeholder-icon | placeholder-bg | 4.5 |

> **Finding from this check:** the approved Sunland input border `#93A39A` was 2.6:1 on white, below WCAG's 3:1 for form fields. Sunland's theme now uses the derived `#8E9490` (3.0:1). Every other approved Sunland colour passes and stays pinned.

### 16.5 How the theme reaches the screen

- **One source:** `deriveTheme` runs **on save** (in Settings → Brand and in Create school). Its output is stored in `schools.theme_tokens`, and a rebuild is triggered.
- **Public site, pre-rendered:** the build writes `<style id="school-theme">:root{…}</style>` into the `<head>` of every page, **before** the main stylesheet loads, so there is never a flash of the wrong colours. The stylesheet itself contains **no brand hex values**, only `var(--color-…)`. Also emitted:
  - `<meta name="theme-color" content="{primary}">`
  - the favicon from the crest
- **Phase 1 (file source):** the build calls `deriveTheme(school.brand_primary, school.brand_accent, school.theme_overrides)` directly.
- **Admin:** after login, the app sets the same CSS variables on `:root` from the selected school's `theme_tokens`. Switching school (multi-school users) swaps the variables.
  - **Platform screens** (Schools) use the platform's own neutral theme, so it's always clear when you are outside a school.
- **Preview** (Settings → Brand, and the content preview) applies an unsaved theme by setting the variables on the preview container or iframe only.
- **Facebook share images and emails** (invites, contact notifications) use `theme_tokens` primary for their header band.
- **Third-party embeds** (Google Maps) are not themed.

### 16.6 Test fixtures

Unit tests for `deriveTheme` must cover at least these inputs. Each case must return `problems: []`, give deterministic output, and produce the adjustments shown.

| Primary | Accent | Expected |
|---|---|---|
| `#173F2A` | `#B8892B` | No adjustments. Tint ≈ `#E4F1E8`. With Sunland overrides, the approved values. |
| `#1F3A68` (navy) | `#C8102E` (red) | No adjustments |
| `#6D1F2F` (maroon) | `#C9A227` (gold) | Accent darkened to pass 3:1 on white |
| `#4FA3E0` (light blue) | none | Primary darkened, `severe: true` |
| `#F2C200` (yellow) | `#1A1A1A` | Primary darkened, `severe: true` (UI recommends swapping: yellow as accent) |
| `#111111` (black) | none | Neutral grey accent, no random hue |
| `#FFFFFF` | none | Primary darkened to grey, `severe: true` |
| `#008080` (teal) | `#FF7F50` (coral) | Both adjusted slightly |

### 16.7 Rules for designers and developers

- **Never write a brand hex value in a component or stylesheet.** Use the tokens. A lint rule (stylelint `color-no-hex`, with an allow-list for the fixed semantic colours) enforces it.
- **Don't build meaning from brand colour.** A school whose primary is red must not make every heading look like an error. Errors always have the danger icon and text, and never rely on colour alone (already required in §2.2).
- **Photos and the crest are never recoloured.**
- **Admin UI copy says "your school's colour", never "green".** The same goes for this document's older wording: where §1–§15 or `03` say "mint", "green", "gold" or "Oxford grey", read them as `tint-1`, primary, accent and `tint-2`.
- **New tokens** must be added to `deriveTheme`, `validateTheme` (if text) and §16.3, never as one-off colours.

### 16.8 Brand settings (admin)

See `design-reference/admin/settings-brand.html`. Who can edit:
- **School admin:** primary, accent, crest, wordmark lines.
- **Platform admin:** additionally, pinned overrides and the "problems" view.

**Brand card fields:**
- Primary colour (swatch + hex input + native colour picker)
- Accent colour (optional; placeholder shows the automatic choice)
- a "See all generated colours" disclosure listing the main tokens with hex values, and the line "All 20 contrast checks pass"

**Adjustment note** (warning style), shown when `adjustments` is not empty:
- "We darkened your colour so text stays readable: #4FA3E0 → #0C6FA8."
- If `severe`, add: "This is a big change. Very light or bright colours usually work better as the accent colour, with a darker primary."
- The adjusted values are what gets saved. The original input is kept in the field so the school recognises it.

**Live preview** (sticky, right column on desktop, below on mobile): a miniature of the top bar, header with wordmark and Admissions button, hero band, tint section with buttons and link, grey strip, and footer, all in the unsaved theme. The admin around it keeps the saved theme until **Save colours**.

**Saving:**
- Stores the inputs and `theme_tokens`, logs the activity and triggers a rebuild.
- Toast: "Colours saved. The website will update within about 5 minutes."
- The admin switches to the new colours immediately.

**Create school** (platform): the same Brand card is step 2 of the wizard, with the same preview.
