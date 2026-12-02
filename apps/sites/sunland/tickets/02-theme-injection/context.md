# Sunland site 02 — Theme injection

## Parent
`tickets/49-sunland-site/context.md`

## Why this ticket exists
Colours come from the school's saved brand, so a change in the admin changes the website. There must be no flash of wrong colours.

## What you will have at the end
- `<style id="school-theme">` in the head of every pre-rendered page
- `theme-color` meta and favicon from the crest
- Global styles that use only `var(--color-*)`

## What this builds on
Tickets 00, 01; `packages/domain/tickets/03-derive-theme`, **which is not built yet and must be built first**.

## Key concepts
**Stored tokens first.** Use `theme_tokens`; if empty, derive from `brand_primary` and `brand_accent` at build time and log a warning (the dev seed has no tokens).

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §2.2, §16.5
- `sunland-website-project/design-reference/assets/theme-default.css`
- `apps/admin/src/styles/theme-defaults.scss`
