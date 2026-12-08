# Site 22 — Technical implementation

## Files
| File | Change |
|---|---|
| `src/pages/HomePage/Hero/Hero.hooks.ts` | New `useHeroOffset(ref)` |
| `src/pages/HomePage/Hero/Hero.tsx` | Attach ref; always render the brand layer + crest; photo layer between them |
| `src/pages/HomePage/Hero/Hero.module.scss` | Viewport height, photo opacity, layer order, text spacing |
| `src/pages/HomePage/Hero/Hero.constants.ts` | `HERO_OFFSET_VAR = "--hero-offset"` |
| `src/pages/HomePage/Hero/HeroFallback/*` | Split: brand block and crest become usable as layers (crest gets `z-index` above the photo) |

## Height
`useHeroOffset` measures `ref.current.getBoundingClientRect().top + window.scrollY` on mount and on resize (`ResizeObserver` on `document.body` covers the notice strip appearing) and writes it as `--hero-offset` on the section.

```scss
.hero {
  @apply relative overflow-hidden bg-primary;

  height: calc(100svh - var(--hero-offset, 160px));
  min-height: 440px;

  @screen narrow {
    min-height: 380px;
  }
}

.text {
  @apply absolute left-0 right-0 z-[3] text-white;

  bottom: max(theme("spacing.14"), 12vh);
}
```
(`160px` = top bar + masthead on desktop, used only before the script runs. Raw `vh` values are allowed here as they are not tokens.)

## Layers (bottom to top)
1. `bg-primary` on `.hero`
2. `.photo` (`opacity-35`) with the existing `::after` shade
3. Crest watermark (`z-[2]`, opacity unchanged at 0.08; check it still reads over a photo, raise to 0.12 if not)
4. `.text` (`z-[3]`)

`SmartImage`'s `fallback` stays `null`-safe: if the photo fails, layers 1 and 3 are already there.

## Checks
`npx eslint --fix` on changed files; `pnpm --filter sunland typecheck`.
