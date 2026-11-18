# Ticket 08 — Admin content screens

## Why this ticket exists
One list + edit experience per content section, all built on the autosave/draft building blocks. These are repetitive by design: each screen should be a thin composition of shared components, services and the autosave hook.

## Goals
Screens for announcements, events and terms, lunch, documents, people, athletics, uniforms, admissions, academics, about, page text, school settings and brand, users and invites, messages, activity, profile, platform schools, year rollover. Image and file field components with the upload pipeline.

## Scope
In: `apps/admin` screens and field components. Out: draft engine internals.

## What this builds on
Tickets 06, 07 and 09 (storage pipeline).

## Backend support children (under `backend/tickets/`)
`30-list-school-users-rpc` (users list + `update_member`), `31-create-school-rpc` (create school, activation, platform overview)

## Children (all under `apps/admin/tickets/`)
`14-image-field-upload`, `15-document-field-upload`, `16-announcements`, `17-events-terms`, `18-lunch`, `19-documents`, `20-people`, `21-athletics`, `22-uniforms`, `23-admissions`, `24-academics`, `25-about`, `26-page-text`, `27-settings-brand`, `28-users-invite`, `29-messages`, `30-activity`, `31-profile`, `32-platform-schools`, `33-year-rollover`

## References
- `sunland-design-pdfs/03_admin/08` … `24` (every screen)
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §8 (components), §11 (screen specs), §12, §13.2
- `sunland-website-project/design-reference/admin/*.html`
