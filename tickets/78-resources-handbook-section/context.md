# 78 — Handbooks section on Resources

## Summary
On the Sunland Resources page the "Forms" column lists the Student handbook next to real forms. Handbooks are not forms. They move out of Forms into **their own "Handbooks" section**, laid out like Lunch: title and short description on the left, the downloadable file on the right. If no handbook is uploaded, the section is **not shown**.

## Why
A handbook is a reference document, not something to fill in. The other document types (Application, Medical, Permission, Athletics forms) are forms, or are already shown elsewhere on the site, so they need no section of their own.

## Owner decisions (2026-12-15)
- Only the **handbook** gets its own section. The Forms column stays for the form types.
- The section is called **Handbooks** (plural), not "Student handbook": a school can have parent handbooks, sports handbooks, etc. They all share the Handbook document type and are all listed in this one section.
- Title and description are **fixed copy held in the Sunland site**. The admin does not edit them.
- Download sits on the **right** on desktop (same split as Lunch); stacked below the text on mobile.
- No handbook document = no section, no empty note.
- This is Sunland's choice. Other schools may want other sections, so the mapping lives in the school's own site, not in `packages/domain` or the admin.

## Decisions taken here (change them if wrong)
- The site code stays data-driven (a short list of "document sections": type, id, title, description) so adding a section for another type later is one entry. Only Handbook is in the list now.
- Every handbook uploaded is listed as a download link, labelled with its document name (for example "Parent handbook", "Sports handbook").
- Section placement: directly after the Fees and payment | Forms row, on the white band.
- Section copy: title "Handbooks", description "Guides for students and parents." (generic wording, not a school fact; owner to confirm).
- The Forms column loses the handbook; the Forms empty note stays as it is.
- Resources nav dropdown: no change to "Forms". No link is added for the handbook.
- Page lede unchanged.

## Scope
In: Sunland Resources page. Out: backend, admin, `packages/domain`, other sections, tests (paused).

## Design
Artifact "Sunland Resources: document sections" (desktop and 390px mobile).

## Children
| Area | Ticket | Folder |
|---|---|---|
| Sunland site | Handbook section on Resources, handbook out of Forms | `apps/sites/sunland/tickets/41-resources-handbook-section` |

## Builds on
`apps/sites/sunland/tickets/07-resources`, `31-lunch-menu-photo-fallback`.
