# 64 — Sunland real-data seed and onboarding form

## Summary
Replace the design-handoff content in the Sunland seed with real data. Nothing is invented: what the school has not confirmed is left empty or kept as a `[bracketed]` placeholder. Also produce a Google Form for school onboarding that asks for every item still unconfirmed, and for confirmation of every item the owner approved.

## Why
Most seed copy came from the design handoff and was AI-written (About reasons, events, honours). The school's public site must show only facts. Decisions are logged in `backend/seed-assets/SEED-DECISIONS.md`.

## Sources
- FACTS API (read-only, school year 2026-27): grades, courses, terms. A course counts only if a class has a teacher, a section and enrolled students.
- Owner statements (2026-12-09): reasons wording, principles, athletics, contact, holidays.
- The school's printed calendar, Sep to Dec 2026 (owner photos): events.

## Out of scope
Photos, curriculum, book lists, History (asked on the form), bank details, retiring the `book_list` document type (own ticket later).

## Children
| # | Ticket | Folder |
|---|---|---|
| 1 | Seed files rewritten from the sources above | `backend/tickets/57-sunland-real-seed` |
