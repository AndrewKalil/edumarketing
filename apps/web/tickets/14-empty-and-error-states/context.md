# Ticket 14 — Empty and error states

## Parent
`tickets/05-public-site/context.md`

## Why this ticket exists
The design defines every state a section can be in. Page tickets implement their own; this ticket builds the **shared** state components, makes them consistent, and audits the whole site against the state matrix.

## What you will have at the end
Shared `EmptyNote`, `NoticeStrip`, `FallbackHero`, `Skeleton` (public), `ErrorBlock`, `MutedPast` helpers and the image-fallback rules by component; a state-matrix audit page (dev only) and Playwright checks.

## What this builds on
Tickets 03–12.

## Key concepts
**State model** (design system §4): content can be full, partial, empty, expired, loading or failed; promised sections show an Empty note, optional sections disappear entirely; failures never break built content.

**Image fallbacks** (§5.4): a component with no image renders its designed placeholder (not a broken `<img>`).

**Copy** lives in `~constants/copy.ts`, keyed, taken verbatim from §13.1; no string literals for copy in components.

## Affected files
`src/components/{EmptyNote,NoticeStrip,FallbackHero,Skeleton,ErrorBlock,PhotoPlaceholder}/*`, `src/constants/copy.ts`, `src/pages/DevStatesPage/*`, `e2e/web/states.spec.ts`

## References
- `sunland-website-project/docs/07_DESIGN_SYSTEM.md` §3, §4, §5, §6, §13.1
- `sunland-design-pdfs/02_public-states/` (all)
