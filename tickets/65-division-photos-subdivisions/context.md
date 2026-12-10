# 65 — Division photos and subdivisions

## Summary
A division gets its own photo ("Photo for this division"), shown on the Academics page. The About leadership chart shows only the leader and the leader's own People photo. Elementary and High school each get two subdivisions, each led by a lead teacher. The Academics page alternates photo and grade list left/right per division, and drops the hard-coded photo and the "two schools on one campus" line.

## Why
The Academics page showed one hard-coded photo (`ACADEMICS_PHOTO`, an elementary science lesson) next to High school. The division photo was only a leader-photo override for About, which the Academics page ignored.

## Design (owner decisions, 2026-12-09)
- One field, the existing `divisions.image_media_id`, relabelled "Photo for this division". No leader-photo fallback.
- About chart uses the leader's People photo only. Academics uses the division photo only; no photo means the grade list takes the full width and nothing is shown in its place.
- Blocks are the top-level divisions (Elementary, High school); their subdivisions sit side by side inside, as already built. Photo side alternates: left, right, left.
- Subdivisions (seed): Elementary > Early elementary (Pre-K to Grade 3, Ms. Prince), Upper elementary (Grades 4 to 6, Ms. Saunders); High school > Junior high (Grades 7 to 9, Ms. Sinclair), Senior high (Grades 10 to 12, Ms. Petterson). "Upper elementary" is a proposed name; the school confirms on the form.
- The Academics intro line "Sunland is two schools on one campus…" is removed (misleading).

## Children
| # | Ticket | Folder |
|---|---|---|
| 1 | Public divisions view: leader photo vs division photo; seed subdivisions | `backend/tickets/58-division-photo-columns` |
| 2 | Division dialog: "Photo for this division" | `apps/admin/tickets/94-division-photo` |
| 3 | Academics: division photo, alternating layout; remove fixed photo and intro | `apps/sites/sunland/tickets/29-academics-division-photos` |
