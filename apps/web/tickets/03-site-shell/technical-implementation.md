# Ticket 03 — Technical implementation

## Component tree
```
PageLayout
  SkipLink
  TopBar            (location, links, phone/email when present)
  Masthead
    Wordmark        (crest + line 1 + line 2; line 2 and crest optional)
    NavMenu         (items from NAVIGATION constant; dropdown groups)
      DropdownPanel (per group; hover/focus/Esc; arrow keys)
    AdmissionsButton (a normal link styled as button)
    MobileMenuToggle + MobileMenu (<details>/<summary> based)
  <main id="main">{children}</main>
  Footer            (4 columns; base line with © year + motto)
```
One component per file, subcomponents as sibling folders (global rule). `NAVIGATION` is a constant (`~constants/navigation.ts`): groups and routes from design spec §3.2–3.4 with labels that may be overridden by school labels (athletics name).

## Hooks
`useDropdown()` in `DropdownPanel.hooks.ts`: open state, pointer-intent delay, keyboard handlers as `on…Handler` + `useCallback`. `useStickyMasthead()` only if CSS `position: sticky` is insufficient (prefer CSS).

## Accessibility details
`<nav aria-label="Main">`, dropdown buttons `aria-expanded` + `aria-controls`; Esc returns focus to the trigger; the active route uses `aria-current="page"`; landmarks (`header`, `nav`, `main`, `footer`); reduced motion respected.

## Missing-data helper
`getContactLines(school)` in `Footer.utils.ts` returns only the lines that exist (address, phone, email, hours, Facebook) so the footer column adapts (2 items when Facebook missing).

## Tests (Testing Library)
- Renders wordmark with and without crest and line 2
- Phone/email/Facebook missing combinations from §6.2 (table-driven)
- Dropdown: opens on focus, closes on Esc, arrow keys move between items, Tab leaves cleanly
- Mobile menu opens/closes without JS (`details[open]`) and lists Announcements
- Footer shows © current year and motto, only © when motto missing
- axe: no violations on the shell with full data and with minimal data
