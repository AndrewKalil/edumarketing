# 03. Design specification

**First tenant:** Sunland Baptist Academy, Freeport, Grand Bahama
**Author:** Andrew Kalil Ortiz
**Status:** approved design direction, ready for implementation
**Companion files:** `05_USER_STORIES.md`, `04_TECHNICAL_DESIGN.md`, `../content/content-model.ts`, and `../design-reference/`, which holds static HTML for every page plus `site.css`, the images and the font. When this document and the reference HTML disagree, this document wins.

**Implementation note:** this spec describes how the site must look and behave, not how the code is organised. Build the components and tokens below with the owner's existing React component system and coding standards (see `04_TECHNICAL_DESIGN.md` §1). Where an existing component already covers a component described here, configure or extend it, and do not create a duplicate.

---

## 1. Design principles

1. **A living yearbook.** The site is built around real people and real moments: named portraits, staff with titles, teams with their trophies. Real photographs carry the design, not decoration.
2. **Calm and readable.** One typeface (Open Sans). No loud colour blocks: sections alternate between white and soft tints. The school's primary colour (hunter green for Sunland) is used for text, links, buttons, the top bar and the footer.
3. **Left-aligned and structured.** Content is left-aligned on a 1240px grid. Each section has its own layout. There is no repeated "centred heading plus rule" pattern.
4. **Built for parents on phones.** The most-used information (calendar, uniforms, book lists, lunch, contact) is reachable in two taps from anywhere.
5. **Nothing school-specific in code.** Colours, names, labels and content come from school settings and content (see `04_TECHNICAL_DESIGN.md` and `../content/content-model.ts`).
6. **Avoid generated-design clichés.** No gradient washes (except the hero legibility overlay), no emoji, no all-caps eyebrow labels above headings, no decorative numbering, no rounded "card kits" with drop shadows.

---

## 2. Design tokens

Implement the tokens below as CSS custom properties.

**All colour tokens are per school.** They are generated from the school's primary colour (and optional accent) by `deriveTheme`; see `07_DESIGN_SYSTEM.md` §16 and `design-reference/assets/theme.js`. The values below are **Sunland's**, given so the reference design can be checked. Components must use the token names only; no hex value may appear in component code.

### 2.1 Colour

| Token                                          | Sunland value                   | Role                                                                                      |
| ---------------------------------------------- | ------------------------------- | ----------------------------------------------------------------------------------------- |
| `--color-primary`                              | `#173F2A`                       | School colour: headings, links, primary buttons, top bar, footer, table header rules      |
| `--color-primary-hover`                        | `#0E2A1B`                       | Hover state of primary buttons and links                                                  |
| `--color-primary-deep` (+ `-rgb`)              | `#0E2A1B`                       | Hero overlay gradient, shadows (`rgb(var(--color-primary-deep-rgb) / .82)`)               |
| `--color-primary-rgb`                          | `23 63 42`                      | Dropdown and card shadows                                                                 |
| `--color-accent`                               | `#B8892B`                       | Active nav underline, focus outline, `.more` underline, step numbers, quote rule          |
| `--color-accent-light`                         | `#D9C08A`                       | Footer column headings, wordmark line two on the footer                                   |
| `--color-accent-dark`                          | `#6B5A2E`                       | Wordmark line two on white, "Today", "Special"                                            |
| `--color-accent-on-dark`                       | derived                         | Focus outline on the top bar and footer                                                   |
| `--color-tint-1`                               | `#E3EFE6`                       | Brand-tinted section background ("mint"), dropdown hover, light button hover, empty notes |
| `--color-tint-1-border`                        | `#CFE0D4`                       | Border of tinted boxes                                                                    |
| `--color-tint-hover`                           | derived                         | Row hover in admin lists                                                                  |
| `--color-tint-2`                               | `#F3F5F4`                       | Soft grey section background ("Oxford grey")                                              |
| `--color-surface-subtle`                       | derived                         | Admin subtle surfaces (month headers, item cards)                                         |
| `--color-ink`                                  | `#1A1F1C`                       | Body text                                                                                 |
| `--color-ink-2`                                | `#3A4540`                       | Lede text                                                                                 |
| `--color-muted`                                | `#5A6560`                       | Captions, secondary text, breadcrumbs                                                     |
| `--color-line`                                 | `#DCE3DE`                       | Dividers, header bottom border, table row lines                                           |
| `--color-input-border`                         | `#8E9490`                       | Form field borders (3:1; the earlier `#93A39A` failed WCAG 1.4.11)                        |
| `--color-placeholder-bg` / `-border` / `-icon` | `#EEF0EF` / `#A9B6AE` / derived | Photo placeholders (design-time only)                                                     |
| `--color-skeleton`, `--color-toggle-off`       | derived                         | Admin loading bars, switch off state                                                      |
| `--color-on-primary`                           | `#FFFFFF`                       | Text on primary                                                                           |
| `--color-on-primary-soft`                      | `#E3EFE6`                       | Top bar text, hero subtitle                                                               |
| `--color-footer-text`                          | `#D3E2D8`                       | Footer body text                                                                          |
| `--color-footer-base`                          | `#B5CABC`                       | Footer copyright line                                                                     |
| `--color-white`                                | `#FFFFFF`                       | Page background (fixed)                                                                   |

**Contrast:** every theme, derived or pinned, must pass the pairs in `07` §16.4. Saving a theme that fails is blocked.

### 2.2 Typography

- **Typeface:** Open Sans (Google Fonts, SIL Open Font License). Self-host the variable font (`OpenSans-VariableFont_wdth,wght.ttf` plus italic), subset to Latin, in `woff2` format, with `font-display: swap`.
- **Fallback stack:** `'Open Sans', system-ui, -apple-system, 'Segoe UI', Arial, sans-serif`.
- **One family only.** There is no serif or display face. The wordmark is also Open Sans.

| Style                               | Size / line height | Weight                 | Tracking | Colour      | Mobile (≤960px) |
| ----------------------------------- | ------------------ | ---------------------- | -------- | ----------- | --------------- |
| Hero title                          | 60px / 1.12        | 700                    | −0.02em  | white       | 36px            |
| H1 (page title)                     | 52px / 1.12        | 700                    | −0.02em  | primary     | 36px            |
| H2 (section)                        | 36px / 1.2         | 700                    | −0.015em | primary     | 32px            |
| H3                                  | 22px / 1.3         | 600                    | 0        | primary     | 22px            |
| H4 (list item title)                | 18px / 1.4         | 600                    | 0        | ink         | 18px            |
| Lede                                | 21px / 1.6         | 400                    | 0        | ink-2       | 19px            |
| Body                                | 17px / 1.7         | 400                    | 0        | ink         | 17px            |
| Small                               | 15px / 1.6         | 400                    | 0        | muted       | 15px            |
| Caption                             | 14px / 1.45        | 400 (bold lead-in 600) | 0        | muted       | 14px            |
| Nav item                            | 16px               | 500                    | 0        | ink         | 15px at ≤1120px |
| Button                              | 16px               | 600                    | 0        | n/a         | n/a             |
| Wordmark line 1 ("SUNLAND")         | 22px / 1           | 700                    | 0.06em   | primary     | 19px            |
| Wordmark line 2 ("BAPTIST ACADEMY") | 11px / 1           | 600                    | 0.12em   | accent-dark | 10px            |

Rules:

- **Sentence case** for all headings, buttons and labels. The only uppercase text is the wordmark.
- **Measure:** body text stays under about 75 characters per line. Ledes are capped at 36em.
- **Headings:** `h1` max-width 13em on page heads.
- **Years:** non-breaking, for example `2026–27` wrapped in `white-space: nowrap` inside headings.

### 2.3 Spacing and layout

- **Container:** `max-width: 1240px`, centred, horizontal padding 48px (22px at ≤960px).
- **Section vertical padding:** 104px (`.sec`) or 72px (`.sec.sm`). Both become 64px at ≤960px.
- **Page head padding:** 72px top and 48px bottom (44px and 32px on mobile).
- **Base rhythm:** multiples of 4. Common gaps are 12, 16, 20, 24, 28, 32, 40, 48, 56, 64 and 72px.
- **Grids:**
  - `g2`: 2 equal columns, 64px gap
  - `g3`: 3 columns, 40px gap
  - `g4`: 4 columns, 28px gap (2 columns with a 20px gap on mobile)
  - Split layouts: `5/7`, `7/5` and `4/8` columns with a 72px gap
  - Every grid collapses to 1 column at ≤960px, except `g4`, which becomes 2 columns.

### 2.4 Shape, borders and elevation

- **Border radius:** 2px on buttons and inputs, 0 everywhere else (photos, boxes, sections). Circles only for the crest on the dark footer.
- **Borders:** 1px solid `--color-line`. Lists and tables start with a 1px primary-coloured top rule.
- **Shadows:** only on the dropdown panel: `0 18px 36px rgba(23,63,42,.14)`. Nothing else has a shadow.

### 2.5 Breakpoints

| Name                    | Range      | Main changes                                                                         |
| ----------------------- | ---------- | ------------------------------------------------------------------------------------ |
| Desktop                 | > 1120px   | Full menu at 16px                                                                    |
| Compact desktop         | 961–1120px | Nav items at 15px with 9px padding, wordmark 21px                                    |
| Mobile                  | ≤ 960px    | Menu button replaces the menu, single-column layouts, smaller type (see table above) |
| Minimum supported width | 360px      | No horizontal scrolling                                                              |

### 2.6 Iconography

- Inline SVG line icons: 24×24 viewBox, `stroke="currentColor"`, stroke width 2 (1.4 for the photo placeholder), round caps and joins.
- **Icons used:**
  - chevron-down (12px) for dropdowns
  - menu (☰) and close (✕) at 20px
  - download (arrow into tray) at 18px
  - photo placeholder (frame with sun and mountain) at 40–44px
- No emoji. No icon fonts.

### 2.7 Motion

- **Animations used:**
  - dropdown chevron rotation (0.2s ease)
  - team photo fade (0.45s ease)
- Hover colour changes are instant. There are no scroll-triggered entrance animations.
- `prefers-reduced-motion: reduce` disables all transitions.

---

## 3. Global components

### 3.1 Top bar

- Full-width primary-coloured background, 36px minimum height, 14px text in `--color-on-primary-soft`.
- **Left:** location text ("Freeport, Grand Bahama"), hidden at ≤960px.
- **Right:** quick links (default: Calendar, Parent resources, phone number). Links are white with no underline, and underlined on hover. 22px gap.
- **Behaviour:** the top bar is not sticky. It scrolls away naturally as the visitor scrolls down, while the menu bar below it stays pinned. Do not add JavaScript to hide it. Normal document flow plus a sticky menu bar produces the effect.

### 3.2 Menu bar (masthead)

- **Position:** `position: sticky; top: 0; z-index: 40`.
- **Style:** white background, 1px bottom border in `--color-line`. Height 88px (72px at ≤960px).
- **Brand (left):** 60px crest image (46px on mobile) with a 14px gap, then the two-line wordmark (§2.2). The whole brand links to Home.
- **Menu (right):**
  - Top-level items are buttons (when they have a dropdown) or links. Each item is 88px tall with a 13px horizontal padding and a 6px gap to its chevron.
  - Default order: About us ▾, Academics ▾, Stingers ▾ (athletics brand label), Events ▾, Resources ▾, Contact.
  - **Active state:** the item for the current section, or the open dropdown's button, is primary-coloured with a 3px accent bottom border.
- **Call to action:** "Admissions" primary button, 10px left margin.

### 3.3 Dropdown panel

- Positioned absolutely at `top: 100%`, aligned to the item's left edge. The last group (Resources) aligns right.
- **Style:** minimum width 240px, white, 1px line border, the shadow from §2.4, 8px vertical padding.
- **Links:** 16px, ink colour, 10px × 20px padding. On hover, a mint background with primary-coloured text.
- **Opening and closing:** opens on pointer enter, closes on pointer leave. Click or tap toggles it. Escape closes it and returns focus to its button. A click outside closes it.
- **Gap:** there must be no gap between the button and the panel.

| Group     | Links                                                     |
| --------- | --------------------------------------------------------- |
| About us  | Why Sunland, Leadership, Our history, Principles          |
| Academics | Elementary school, High school, Courses, The school day   |
| Stingers  | Teams, Honours, Joining a team                            |
| Events    | Calendar, Term dates, Public holidays                     |
| Resources | Uniforms, Book lists, Lunch menu, Fees and payment, Forms |

Dropdown links point to the page, plus a section anchor where one exists (for example `/about#leadership`).

### 3.4 Mobile menu (≤960px)

- The menu and the Admissions button are hidden. A "Menu" button appears on the right: 1px primary border, primary text at 600 weight, 44px minimum height, with an icon that switches between ☰ and ✕.
- **Opening:** reveals a panel inside the menu bar (below the brand row) with a 1px top border.
  - Each group is a native `<details>` element. Its summary is 19px / 600, primary-coloured, 12px vertical padding, with a chevron that rotates when open.
  - Links are listed below the summary with 9px vertical padding.
  - Single links (Contact, Admissions) are styled like summaries.
- The menu bar stays sticky while the panel is open.

### 3.5 Buttons and links

| Variant                                   | Default                                            | Hover                               |
| ----------------------------------------- | -------------------------------------------------- | ----------------------------------- |
| Primary (`btn-fill`)                      | Primary background, white text, 1px primary border | Primary-hover background            |
| Secondary (`btn-line`)                    | Transparent background, primary text and border    | Mint background, primary-hover text |
| Light (`btn-light`, for dark backgrounds) | White background, primary text                     | Mint background                     |

- **All buttons:** minimum height 48px, 24px horizontal padding, 16px text at 600 weight, 2px radius. Icon (optional) is 18px with an 8px gap.
- **Button groups:** flex, 12px gap, wrapping.
- **"More" text link (`.more`):** 600 weight, underline with a 5px offset, 2px thick, in accent gold. Used for links such as "Full calendar" and "Meet our leadership team".
- **Download link (`.dl`):** 18px download icon, a 10px gap, then the label at 600 weight. Underlined on hover.
- **Body links:** primary colour, primary-hover on hover.
- **Focus (all interactive elements):** 3px accent outline with a 2px offset.

### 3.6 Photo frame and caption

- `<figure>` containing a frame (`overflow: hidden`, mint background while loading) with the image set to `object-fit: cover`. Each image uses its own focal point (the optional `image_position` field, a CSS `object-position` value).
- **Aspect ratios:**

| Name    | Ratio | Used for                                                  |
| ------- | ----- | --------------------------------------------------------- |
| hero    | 16:9  | Page-wide photos on interior pages                        |
| wide    | 3:2   | Section photos, mosaic large items                        |
| port    | 4:5   | Portraits (student leaders, principal)                    |
| tall    | 3:4   | Spare                                                     |
| sq      | 1:1   | Staff headshots (fixed 120×120), mosaic small items       |
| uniform | 3:5   | Uniform option photos, with the image anchored to the top |

- **Caption:** 14px muted text with a 10px gap above. It can start with a bold lead-in in ink colour (for example **"Stinger Nation."** followed by the rest of the caption).

### 3.7 Photo placeholder

Shown when a photo is not yet available.

- A frame of the same aspect ratio, with the placeholder background, a 1px dashed placeholder border, a centred 44px photo icon and the label "Photo" (13px / 600).
- Has `role="img"` and `aria-label="Photo placeholder"`.
- The caption below describes the shot needed (for example "Map showing the school's location in Freeport.").

### 3.8 Page head (interior pages)

- 72px top padding and 48px bottom padding.
- Contents, in order:
  1. breadcrumb (14px muted, "Home / Page", with the Home link muted and underlined on hover)
  2. H1 (max-width 13em)
  3. lede (22px top margin)
- Optional right-hand column using the 7/5 split: a theme quote (§3.15) or a button group, aligned to the bottom.

### 3.9 Rows list (`.rows`)

- A list with a 1px primary top rule. Each item has 18px vertical padding and a 1px line bottom border.
- **Two-column variant (`.rows.two`):** grid with a 200px first column and a 24px gap (stacked on mobile). Used for dates and event names, times and activities, and labels and values.
- **Year variant:** first column 110–120px containing the year in `.yr` style (24px / 700 / primary).

### 3.10 Table

- Full width, collapsed borders, 17px text.
- **Header cells:** 15px / 600, primary colour, 1px primary bottom border.
- **Body cells:** 14px vertical and 18px right padding, 1px line bottom border, top-aligned.
- **Caption:** 14px muted, left-aligned, above the table.
- Wrapped in a horizontally scrollable container (`overflow-x: auto`).

### 3.11 Steps (ordered process)

- An ordered list with a 1px primary top rule. Each item is a grid of a 56px number column and the content, with a 20px gap, 22px vertical padding and a 1px line bottom border.
- **Number:** 28px / 700 in accent gold.
- **Content:** H4 title plus description.
- Use only for a real sequence (the admissions steps).

### 3.12 Box / panel

- 36px padding (26px × 22px on mobile), white background, 1px line border.
- **Mint variant:** mint background with the mint border.
- Used for key dates, team boxes and the contact form.

### 3.13 Quick links strip (home)

- A 4-column grid sitting directly under the hero, with a 1px line bottom border.
- Each link has 26px vertical padding and 28px right padding, with a 1px line right divider (none on the last item).
  - **Title:** 19px / 600 / primary. Underlined in accent gold on hover.
  - **Sub-label:** 15px muted.
- On mobile it becomes 2 columns. The right dividers are removed and each item gets a bottom border.

### 3.14 Yearbook portrait

- A portrait frame (4:5), then a caption with the name (18px / 600 / primary) and the role (15px muted).
- **Student leadership:** 4 portraits in a row (`g4`).
- **Staff variant (`.staff`):** a 3-column grid with a 40px row gap and a 32px column gap. Each item is a 120×120 square photo beside the name and title, with a 20px gap. On mobile, 1 column.

### 3.15 Theme quote

- A 3px accent left border with 28px left padding.
- **Quote:** 28px / 600 / primary, line height 1.3, with no quotation marks added.
- **Source line:** 15px muted, 10px above.
- On mobile the quote is 22px.

### 3.16 Photo mosaic

- A 12-column grid with a 20px gap.
- **Row 1:** a 3:2 item spanning 7 columns and a 3:2 item spanning 5 columns.
- **Row 2:** three square items, each spanning 4 columns.
- Every item has a caption with a bold lead-in.
- On mobile it becomes a single column.

### 3.17 Team box with hover photo (athletics)

- A box (§3.12) with a minimum height of 190px, containing the team name (H3) and detail text.
- A background layer holds the team photo (`object-fit: cover`, focal point around the centre at 45%).
- **On pointer hover:** the background layer fades from opacity 0 to 0.2 over 0.45s, so the text stays fully readable.
- **On touch devices (`hover: none`):** the photo is shown permanently at 0.12 opacity.
- **No photo yet:** the background shows a placeholder (`#C9D9CE` background with the photo icon and "<Team> photo").
- `prefers-reduced-motion`: no transition.
- The photo is decorative (`aria-hidden="true"`, empty alt), since the team name carries the meaning.

### 3.18 Uniform group

- A grid with a 4-column text area and an 8-column photo area (56px gap), 40px vertical padding, and 1px line borders top and bottom.
- **Text column:** H3 (the grade group), then the rules at 17px, with bold labels such as **Girls:**, **Boys:**, **Prefects:**.
- **Photo column:** a grid of option photos (4 columns for groups with 4 options, 5 columns for 5). Each photo uses the 3:5 frame on the Oxford grey background, anchored to the top, with a 14px caption naming the option.
- On mobile the text sits above the photos, and the photos form a 2-column grid.

### 3.19 Forms

- **Field:** a label (16px / 600) above the input with a 6px gap. 18px between fields.
- **Inputs, selects, textareas:** 17px text, 12px × 14px padding, 1px input border, 2px radius, white background. Textareas have a minimum height of 150px and resize vertically only.
- **Focus:** 2px accent outline with a 1px offset, and the border turns primary.
- **Required fields:** marked by the `required` attribute and validated. The label does not use an asterisk. Error text appears below the field in plain language (for example "Enter your email address so we can reply.").
- **Submit:** primary button labelled "Send message". On success, an inline confirmation replaces the form: "Thank you. Your message has been sent to the school office."

### 3.20 Footer

- Primary-coloured background, 72px top padding, 32px bottom padding, 16px text in the footer text colour.
- **Grid:** a 5-column brand area and three 2-column link columns (48px gap). On mobile it becomes 2 columns.
- **Brand area:** 72px crest on a white circle, the wordmark in white with line two in light gold, then the address block (line height 1.75, 22px above).
- **Link columns:** heading 15px / 600 in light gold. Links are white with no underline, underlined on hover.
  - School: About us, Academics, Admissions, Stingers
  - Parents: Calendar, Uniforms, Book lists, Lunch menu
  - Contact: Contact us, Visit the school, Facebook page
- **Base line:** 56px above, with a 1px border in `rgba(255,255,255,.2)` and 14px text. Left: "© {year} {school name}". Right: the motto.

---

## 4. Page specifications

The section order is fixed. The data source for each section is noted in brackets: a table name from `../supabase/schema.sql` (the same name is used as a collection in `../content/sunland-seed.json` during Phase 1), or `page_content: page/section` for single blocks of page text. The full mapping is in §4.11.

### 4.1 Home (`/`)

1. **Hero** [`schools`: theme_year, theme_text, theme_reference, hero image]
   - Full-bleed photo, 640px tall (520px on mobile), `object-position` taken from the focal point (default `center 30%`).
   - Overlay: `linear-gradient(180deg, rgba(14,42,27,0) 35%, rgba(14,42,27,.82) 100%)`.
   - Text sits in the container, 56px from the bottom (32px on mobile):
     - hero title, for example "Equipped for every good work." (max-width 12em)
     - subtitle at 19px in the soft on-primary colour, 18px above, for example "Our theme for the 2026–27 school year, from 2 Timothy 3:17."
   - The hero photo must have meaningful alt text.
2. **Quick links** [fixed in code, labels from `page_content: home/quick_links`]: Admissions ("Places for 2027–28"), Calendar ("Term dates and events"), Uniforms ("What to wear, by grade"), Stingers ("Teams and honours"). See §3.13.
3. **Introduction** (white, 5/7 split)
   - Left: H2, for example "A Christian school for Freeport families, from pre-K to Grade 12".
   - Right: lede, a body paragraph, then buttons "About Sunland" (primary) and "Arrange a visit" (secondary), 28px above.
4. **Student leadership** (mint)
   - Header row (5/7 split, aligned to the bottom, 48px below): H2 "Student leadership 2026–27" on the left, a muted intro on the right.
   - Then 4 yearbook portraits [`people`: category student, current school_year, published, consent recorded].
5. **Principal's welcome** (white, 4/8 split)
   - Left: the principal's portrait (4:5) with the caption "**Ms. Kellie Brown**, principal".
   - Right: H2 "Welcome, Ms. Kellie Brown", a lede, the welcome message [`page_content: home/welcome`; portrait from `people` role principal], and a "Meet our leadership team" `.more` link to `/about#leadership`.
6. **Life at Sunland** (Oxford grey): H2, then the mosaic (§3.16) [`page_content: home/mosaic` (5 images with alt text)].
7. **Admissions and coming up** (white, `g2`)
   - Left: H3 at 34px "Admissions for 2027–28", a short paragraph, and the `.more` link "How to apply".
   - Right: H3 at 34px "Coming up", then a two-column rows list of the next 3 events (date in bold, then title and time), and the `.more` link "Full calendar".

### 4.2 About us (`/about`)

1. **Page head** (7/5 split): breadcrumb, H1 "About Sunland", lede. Right: theme quote "Soaring to excellence." with the source line "A watchword of the Sunland family".
2. **Wide photo** (16:9) in the container [`page_content: about/photo`]: the beach clean-up.
3. **Why families choose Sunland** (white, 4/8 split): H2 on the left. On the right, a rows list of five items, each an H4 title plus a description.
4. **Leadership** (`#leadership`, mint): H2, a lede ("The people responsible for each part of the school in 2026–27."), then the staff grid (§3.14) in display order. The principal comes first, then the senior mistresses, then the lead teachers.
5. **Our history** (`#history`, white, 4/8 split): H2 plus a muted note. On the right, a rows list (year variant) of milestones.
6. **Principles** (`#principles`, Oxford grey): H2, a lede, then `g3` columns for Discipline, Christian values and Knowledge (H3 plus paragraph).

### 4.3 Academics (`/academics`)

1. **Page head:** H1 "Academics", lede "Sunland is two schools on one campus…".
2. **Elementary school** (white, 5/7 split, vertically centred)
   - Left: photo (3:2).
   - Right: H2, a muted line naming the division and its senior mistress, a description, then a rows list of sub-groups with the label on the left and the lead teacher (muted) on the right.
3. **High school** (mint, 7/5 split, mirrored): text on the left, a portrait photo on the right.
4. **Courses** (`#courses`, white, 4/8 split): H2 plus a muted note, then the courses table with 3 columns.
5. **The school day** (`#day`, Oxford grey, 4/8 split): H2 plus a note. On the right, a `g2` with the timetable rows (time, then activity) and a notes paragraph.

### 4.4 Admissions (`/admissions`)

1. **Page head** (7/5 split): H1, a lede with the opening date. Right: buttons "Application form" (primary, with download icon) and "Arrange a visit" (secondary).
2. **How to apply** (white, 7/5 split)
   - Left: H2 plus the steps (§3.11).
   - Right: a mint box "Key dates, 2027–28" containing a two-column rows list.
3. **What to bring and Fees** (Oxford grey, `g2`): a rows list of documents, and the fees table with the note "Books, uniforms and exam fees are extra" followed by a "How to pay" link.
4. **Questions** (white, `.sec.sm`, 5/7 split): H2 "Questions about admissions?" and a lede with the phone, email and contact link.

### 4.5 Stingers / athletics (`/athletics`, labelled with the athletics brand name)

1. **Page head:** H1 "Sunland Stingers", lede "Welcome to Stinger Nation…".
2. **Hero photo** (16:9) with a caption [`page_content: athletics/hero`].
3. **Honours** (`#honours`, white, 4/8 split): H2 on the left. On the right, a rows list (year variant: year, then title) and a closing paragraph about scholarships.
4. **Teams** (`#teams`, mint): H2, then team boxes with hover photos (§3.17) in `g3`. Current teams: Basketball, Volleyball, Track and field, Softball, Soccer, Sports day.
5. **Joining a team** (`#join`, white, 5/7 split, centred): a photo with a caption on the left. On the right, H2, requirements text, and a download link to the athletics permission form.

### 4.6 Calendar (`/calendar`)

1. **Page head** (7/5 split): H1 "Calendar 2026–27", a lede, and a "Download the calendar" button.
2. **Term dates** (`#terms`, 4/8 split): H2 plus a note, then a table with the columns Term, Begins, Mid-term break, Ends.
3. **Events** (`#events`, Oxford grey): H2, then `g3` month blocks, each an H3 month name plus a small rows list ("**Thu 12** Parent–teacher conferences").
4. **Public holidays** (`#holidays`, 4/8 split): H2 plus "The school is closed on these days.", then a two-column rows list.

### 4.7 Parent resources (`/resources`)

1. **Page head:** H1 "Parent resources", a lede.
2. **Uniforms** (`#uniforms`)
   - Header row (5/7 split): H2 "Uniforms for 2026–27" and the muted note "Worn on non-PE days…".
   - Three uniform groups (§3.18):
     - **Pre-K to Grade 3:** 4 options
     - **Grades 4 to 9:** 4 options, plus the prefect rule
     - **Grades 10 to 12:** 5 option photos (girls, boys, Grade 11 prefects, Grade 12 prefects, Grade 12)
   - Closing row: the supplier note and a "Full uniform guide (PDF)" download link.
3. **Book lists** (`#books`, Oxford grey, 4/8 split): H2 plus a note. On the right, download links per grade in 3 columns of rows lists.
4. **Lunch** (`#lunch`, 4/8 split): H2 plus a note. On the right, a `g2` with the price and allergy text plus the term PDF link, and the current week's menu as a two-column rows list (Monday to Friday).
5. **Fees and payment, and Forms** (`#fees`, `#forms`, mint, `g2`): payment methods as a rows list (H4 plus text), and the forms as download links.

### 4.8 Contact (`/contact`)

1. **Page head:** H1 "Contact us", lede "Call, email or visit the school office. We reply to messages within two school days."
2. **Details and form** (5/7 split)
   - Left: a rows list (Address, Phone, Email, Office hours, Facebook), then the map embed (3:2), or a placeholder if no map is set.
   - Right: a box with H3 "Send a message" and the form (§3.19). Topic options: Admissions, Fees and payment, Athletics, Something else.

### 4.9 Announcements (Phase 2: `/announcements` and `/announcements/:slug`) [`announcements`]

Not in the static reference. Build it from the existing components:

- **Listing:** page head, then a rows list (newest first, pinned items first) showing the date (small muted), H3 title linking to the detail page, and a one-line excerpt.
- **Detail:** page head (breadcrumb Home / Announcements, H1 as the title, the date as the lede), an optional wide photo, then the body in the 40em measure.
- **Pinned notice on Home:** a mint strip directly under the menu bar, 14px vertical padding, containing the title (600 weight) and a "Read more" `.more` link. It is not sticky. Only one is shown (the most recent pinned).

### 4.10 Flexible pages

Not in scope. All pages have a fixed structure. Editable text inside them comes from `page_content`.

### 4.11 Section to data mapping

| Page       | Section                                                   | Source                                                                                                                                                              |
| ---------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Global     | Top bar, footer, contact details                          | `schools` (phone, email, address, office_hours, facebook_url)                                                                                                       |
| Home       | Hero                                                      | `schools` theme fields and hero image                                                                                                                               |
| Home       | Introduction, welcome, Life at Sunland, admissions teaser | `page_content` (page_key `home`)                                                                                                                                    |
| Home       | Student leadership                                        | `people` (student, current year)                                                                                                                                    |
| Home       | Coming up                                                 | `events`: next 3 upcoming, published, not hidden                                                                                                                    |
| Home       | Pinned notice (Phase 2)                                   | `announcements`: most recent pinned, visible                                                                                                                        |
| About      | Why families choose Sunland                               | `about_reasons`                                                                                                                                                     |
| About      | Leadership                                                | `people` (staff, show_on_site, sort_order)                                                                                                                          |
| About      | History                                                   | `history_items`                                                                                                                                                     |
| About      | Principles                                                | `principles`                                                                                                                                                        |
| Academics  | Divisions                                                 | `page_content` (academics/elementary, academics/high) plus `people` lead teachers                                                                                   |
| Academics  | Courses                                                   | `course_columns` + `course_rows`                                                                                                                                    |
| Academics  | School day                                                | `timetable_rows` + `page_content: academics/day_notes`                                                                                                              |
| Admissions | Steps, key dates, documents, fees                         | `admissions_steps`, `admissions_dates`, `required_documents`, `fees`                                                                                                |
| Admissions | Application form button                                   | `documents` type application_form                                                                                                                                   |
| Stingers   | Honours                                                   | `honours`                                                                                                                                                           |
| Stingers   | Teams                                                     | `teams`                                                                                                                                                             |
| Stingers   | Permission form                                           | `documents` type athletics_form                                                                                                                                     |
| Calendar   | Term dates                                                | `terms`                                                                                                                                                             |
| Calendar   | Events by month                                           | `events` (grouped by month in America/Nassau time)                                                                                                                  |
| Calendar   | Public holidays                                           | `events` category holiday                                                                                                                                           |
| Calendar   | Download                                                  | `documents` type calendar                                                                                                                                           |
| Resources  | Uniforms                                                  | `uniform_groups` + `uniform_options`; guide from `documents` type uniform_guide                                                                                     |
| Resources  | Book lists                                                | `documents` type book_list, grouped by grade                                                                                                                        |
| Resources  | Lunch                                                     | `lunch_weeks` / `lunch_days` / `lunch_items` (current week); term PDF from `documents` type lunch_menu; price and allergy text from `page_content: resources/lunch` |
| Resources  | Fees and payment                                          | `page_content: resources/payment`                                                                                                                                   |
| Resources  | Forms                                                     | `documents` types application_form, medical_form, permission_form, athletics_form                                                                                   |
| Contact    | Details                                                   | `schools`                                                                                                                                                           |
| Contact    | Form                                                      | posts to the contact function; stored in `form_submissions` in Phase 2                                                                                              |

---

## 5. Interaction and behaviour summary

| Behaviour                | Specification                                                                                                                                                                                               |
| ------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sticky menu              | Menu bar `position: sticky; top: 0`. Always visible while scrolling, on desktop and mobile.                                                                                                                 |
| Top bar hides on scroll  | The top bar sits in normal flow above the sticky menu bar, so it scrolls out of view immediately. No JavaScript, and no reappearing on scroll up.                                                           |
| Anchored sections        | Sections with ids use `scroll-margin-top` equal to the menu bar height plus 16px, so headings are not hidden under the sticky bar.                                                                          |
| Dropdowns                | Pointer: open on enter, close on leave. Click or tap toggles. Keyboard: Enter or Space toggles, arrows move, Escape closes. `aria-expanded` is kept in sync.                                                |
| Mobile menu              | Button toggles the panel. Groups use `<details>`. The panel closes when a link is chosen.                                                                                                                   |
| Team photo hover         | Fades to 0.2 opacity over 0.45s on hover. Shown permanently at 0.12 on touch devices.                                                                                                                       |
| Upcoming events          | The home page shows the next 3 published, future events. Phase 1: computed at build time and again in the browser on load, so a stale build never shows a past event. Phase 2: read live from the database. |
| Expiry                   | Expired announcements and past events are hidden without manual work.                                                                                                                                       |
| Reduced motion           | All transitions disabled.                                                                                                                                                                                   |
| Preview (admin, Phase 2) | Draft content renders in the real page components in a preview route, with a width switch for 390px, 768px and 1440px. Preview never changes the public site.                                               |

---

## 6. Content and voice

- **Plain, warm and specific.** Write from the family's point of view ("What to bring", "How to apply").
- **Spelling:** British and Bahamian English (colour, programme, enrol, centre).
- **Dates:** "Thursday 12 November" in text, and "Thu 12 Nov" in compact lists. Times: "3:00 pm".
- **Numbers:** "Grades 4 to 9" in prose, and "Pre-K".
- **Buttons:** state the action ("Send message", "Download the calendar", "Start an application").
- **Placeholders:** text in square brackets (for example "[242-XXX-XXXX]") marks content the school must confirm. Never publish invented facts about real people.
- **Student privacy:** no student names or photos without recorded consent (enforced in the database: see `04_TECHNICAL_DESIGN.md` §5).

---

## 7. Imagery guidelines

- **Real Sunland photography only.** No stock photos of people.
- **Exception:** the uniform option images are the school's own illustrative poster images.
- **Preferred shots:** natural light, faces visible, groups in uniform, action in sport.
- **Minimum source sizes:** hero 2000px wide, section photos 1200px wide, portraits 800px tall.
- **Alt text** describes what is shown, for example "Girls volleyball team holding a trophy and medals in a gymnasium". Decorative images (team hover backgrounds) use empty alt text.
- **Crops follow the focal point.** Never crop through faces.
- **Placeholders** describe the needed shot in their caption.

---

## 8. Accessibility checklist

- One `h1` per page, and logical heading order.
- Landmarks: `header`, `nav` (with an `aria-label` per navigation), `main`, `footer`.
- A skip link ("Skip to content") appears as the first focusable element when it receives focus.
- All interactive elements are reachable and operable by keyboard, with the visible focus style from §3.5.
- Touch targets are at least 44×44px on mobile.
- Colour is never the only signal. The active nav item has both a colour change and an underline.
- Tables have header cells. Forms have associated labels and error messages linked with `aria-describedby`.
- The crest in the brand link uses empty alt text, because the wordmark text provides the name. The footer crest is also decorative.

---

## 9. Design reference files

The `design-reference/` folder contains:

| File                                                                                                                               | Contents                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------- |
| `home.html`, `about.html`, `academics.html`, `admissions.html`, `stingers.html`, `calendar.html`, `resources.html`, `contact.html` | Each page as rendered in the approved design, with Sunland's seed content |
| `home-drop.html`                                                                                                                   | Home with the Academics dropdown open                                     |
| `home-mobmenu.html`                                                                                                                | Home with the mobile menu open (view at 390px width)                      |
| `assets/site.css`                                                                                                                  | The complete stylesheet used by the reference pages                       |
| `assets/img/`                                                                                                                      | All photographs and uniform images, cropped as used                       |
| `assets/fonts/`                                                                                                                    | Open Sans variable font files and licence                                 |

**Notes on the reference HTML:**

- The reference pages are static. Dropdowns, the mobile menu and hover states are shown in specific files, or described in this document.
- Class names in the reference are a guide, not a requirement. Implement them with the project's component standards.
- Seed content in the reference is Sunland's. Placeholder values in brackets must be confirmed with the school before launch.
