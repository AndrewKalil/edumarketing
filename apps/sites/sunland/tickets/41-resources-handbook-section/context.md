# 41 — Resources handbooks section (Sunland site)

## Parent
`tickets/78-resources-handbook-section`

## Why
The Forms column on `/resources` lists the Student handbook, which is not a form. The handbook gets its own section, shown only when a handbook is uploaded.

## End state
- The Forms column lists only Application, Medical, Permission and Athletics forms. The handbook is gone from it.
- A new "Handbooks" section sits directly after the Fees and payment | Forms row (white band): title and description on the left (`ui.split48`, like Lunch), one download link per handbook on the right (a school can have parent, sports, etc. handbooks).
- No handbook uploaded: no section, no heading, no gap, no empty note.
- Section anchor id `handbook`.
- Mobile (390px): columns stack, text first, no sideways scroll.
- Nothing else changes: Fees, Forms empty note, nav, lede.

## Builds on
`apps/sites/sunland/tickets/07-resources`, `31-lunch-menu-photo-fallback`.

## References
Design artifact "Sunland Resources: document sections". Code: `apps/sites/sunland/src/pages/ResourcesPage/` (`FeesAndForms/`, `LunchSection/`, `ResourcesPage.utils.ts`, `ResourcesPage.constants.ts`), `src/constants/copy/resources.ts`.
