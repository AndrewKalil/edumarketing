# Ticket 27 — Technical implementation

Tables: `school_profiles` (all fields `blur`/`change`), `school_branding`, `school_years` (theme text/reference/hero), `schools` (platform admin direct writes).

`BrandCard.hooks.ts`:
```ts
const onPrimaryCommitHandler = useCallback((hex: string) => {
  const result = deriveTheme({ primary: hex, accent: accent ?? null, overrides: themeOverrides });
  if (result.problems.length > 0) { setProblems(result.problems); return; }
  setAdjustments(result.adjustments);
  recordChanges({ schoolId, changes: [
    { op: "update", table: "school_branding", row_id: schoolId, field: "brand_primary", value: result.adjustedPrimary },
    { op: "update", table: "school_branding", row_id: schoolId, field: "theme_tokens", value: result.tokens },
  ]});
}, [...]);
```
(Same for accent; the colour picker commits on close, mode `change`.) The "All N contrast checks pass" line counts `CONTRAST_PAIRS.length`. Severe adjustments add the extra sentence from §16.8.

`SchoolYearCard`: current year select records `is_current` updates for old then new (ordered batch); "Start a new school year" opens the rollover wizard (ticket 33).

`ThemeOfYearCard`: `theme_text`, `theme_reference` [blur], hero photo via `ImageField` with focus point and previews at the desktop and mobile hero crops.

## Tests
- Primary change records the atomic pair; problems block; adjustment note and severe sentence for `#4FA3E0`
- Preview applies only inside its container; admin theme unchanged until publish
- Crest/wordmark/share image fields; wordmark line 1 required (soft), line 2 optional
- Map link validation messages
- Platform-only fields hidden/read-only for school admins; `theme_overrides` only for platform admins
- Current-year change records ordered updates; both appear in review
- Help text says changes appear after publishing
- axe (contrast of the preview itself uses the same pairs); 390px
