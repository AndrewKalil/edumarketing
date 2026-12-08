# Site 22 — Hero fills the viewport, faded photo backdrop

## Parent
`tickets/58-hero-background`

## Why
The hero is a fixed height, so the theme reference is cut off below the fold on common screens, and an admin-set photo would cover the crest at full strength.

## End state
- The hero's bottom edge is the bottom of the visible viewport on load, at every size: desktop, tablet, phone (uses `svh` so mobile browser bars don't push it below the fold).
- Height = viewport minus everything above the hero (top bar, masthead, pinned notice strip when shown), measured, not hardcoded. Minimum height 440px (narrow: 380px) for short landscape screens; below that the page scrolls normally.
- Before the script runs (pre-rendered HTML) the hero uses a sensible CSS fallback, so there is no big jump.
- The title and reference sit higher: bottom spacing grows with the viewport (about 12vh, at least the current 56px / 32px narrow).
- With a photo: brand colour underneath, the photo at about 35% opacity, the bottom shade gradient, then the crest watermark on top, then the text. The crest is visible with and without a photo.
- Without a photo: unchanged look (brand colour + crest watermark), just taller.

## Builds on
Site 04 (home), admin 81 (sets the photo).

## References
`apps/sites/sunland/src/pages/HomePage/Hero/`, `apps/sites/sunland/src/components/Masthead/`, `apps/sites/sunland/src/components/TopBar/`, `apps/sites/sunland/src/pages/HomePage/NoticeStrip/`
