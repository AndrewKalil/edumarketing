# Domain 31 — Category style (icon and colour)

## Parent
`tickets/72-courses-page/context.md`

## Why
The admin picker and the site badge must agree on which icons and colours exist, which are the defaults and how an unknown value is treated. The rules live once in `packages/domain`; the apps only map names to components and keys to CSS tokens.

## End state
- `CategoryColour` enum (12 keys, mirrors backend 66's check): `Brand`, `Accent`, `Red`, `Orange`, `Amber`, `Green`, `Teal`, `Blue`, `Indigo`, `Purple`, `Pink`, `Slate`. Values are the lowercase strings stored in the DB.
- `CATEGORY_ICONS`: readonly list of `{ name, label, keywords }`, about 60 entries, each `name` a lucide-react component name. `CategoryIconName` is the union of the names.
- `DEFAULT_CATEGORY_ICON = "BookOpen"`, `DEFAULT_CATEGORY_COLOUR = CategoryColour.Brand`.
- `resolveCategoryIcon(name)`: the name if it is in the list, else the default (null, empty, unknown, removed icons all fall back).
- `resolveCategoryColour(value)`: the enum value if valid, else the default.
- `searchCategoryIcons(query)`: case-insensitive match on label and keywords; empty query returns the full list in list order; ranks label-prefix matches first.
- `getNextCategoryColour(used)`: the first colour in enum order (skipping `Brand`) not in `used`; when all are used, cycles from the start. Used by the admin to preselect a colour for a new category.
- Types: `CategoryStyle { icon: string | null; colour: string | null }` and `ResolvedCategoryStyle { icon: CategoryIconName; colour: CategoryColour }`; `resolveCategoryStyle(style)` returns the latter.

- `CourseCategory` (`packages/domain/src/academics/academics.types.ts`) gains `icon: string | null` and `colour: string | null`, matching backend 66 and the regenerated DB types.

## Builds on
`packages/domain/src/academics/` (module layout), `packages/domain/src/enums/`. Needs backend 66 for the key list.
