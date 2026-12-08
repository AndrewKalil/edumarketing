# Admin 81 — Technical implementation

## Files
| File | Change |
|---|---|
| `apps/admin/src/services/schoolYears/schoolYears.types.ts` | Add `heroMediaId: string \| null` to `SchoolYear` (`select("*")` already returns it) |
| `apps/admin/src/services/schoolYears/schoolYears.constants.ts` | Add `HeroMediaId = "hero_media_id"` to `SchoolYearField` |
| `apps/admin/src/pages/SettingsPage/ThemeOfYearCard/ThemeOfYearCard.tsx` | Add the `ImageField` below Reference |
| `apps/admin/src/pages/SettingsPage/ThemeOfYearCard/ThemeOfYearCard.constants.ts` | Add `backgroundPhoto: "Background photo"`; extend `description` |
| Review field labels (where `theme_reference` gets its label) | Add `hero_media_id` → "background photo" |

## Field
```tsx
<ImageField
  label={THEME_OF_YEAR_CARD_COPY.backgroundPhoto}
  tableName={SCHOOL_YEARS_TABLE}
  rowId={currentYear.id}
  field={SchoolYearField.HeroMediaId}
  effectiveValue={currentYear.heroMediaId}
  aspectRatio={ImageAspectRatio.Wide}
/>
```

## Checks
`npx eslint --fix` on changed files; `pnpm --filter admin typecheck`. Check the card at 390px.
