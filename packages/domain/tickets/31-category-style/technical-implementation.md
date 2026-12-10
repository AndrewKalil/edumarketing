# Technical implementation

## Files
Module folder, full file separation (it has helpers, types and constants):
```
packages/domain/src/academics/categoryStyle/
  categoryStyle.constants.ts   # CategoryColour, CATEGORY_ICONS, defaults
  categoryStyle.types.ts
  categoryStyle.utils.ts       # resolve*, search, getNextCategoryColour
  index.ts
```
and `export * from "./categoryStyle";` in `packages/domain/src/academics/index.ts`.

## `categoryStyle.constants.ts`
```ts
// Mirrors the colour check constraint in backend migration <next>_course_category_style.sql.
export enum CategoryColour {
  Brand = "brand", Accent = "accent", Red = "red", Orange = "orange", Amber = "amber", Green = "green",
  Teal = "teal", Blue = "blue", Indigo = "indigo", Purple = "purple", Pink = "pink", Slate = "slate",
}

export const CATEGORY_ICONS = [
  { name: "BookOpen", label: "Book", keywords: ["reading", "literature", "english", "language arts"] },
  { name: "Calculator", label: "Calculator", keywords: ["math", "mathematics", "numbers"] },
  { name: "FlaskConical", label: "Flask", keywords: ["science", "chemistry", "lab"] },
  { name: "Atom", label: "Atom", keywords: ["physics", "science"] },
  { name: "Microscope", label: "Microscope", keywords: ["biology", "science"] },
  { name: "Leaf", label: "Leaf", keywords: ["nature", "environment", "agriculture"] },
  { name: "Globe", label: "Globe", keywords: ["geography", "world", "social studies"] },
  { name: "Languages", label: "Languages", keywords: ["spanish", "french", "foreign language"] },
  { name: "Landmark", label: "Landmark", keywords: ["history", "government", "civics"] },
  { name: "Cross", label: "Cross", keywords: ["bible", "religion", "christian", "faith"] },
  { name: "Music", label: "Music", keywords: ["band", "choir", "arts"] },
  { name: "Palette", label: "Palette", keywords: ["art", "painting", "design"] },
  { name: "Theater", label: "Theatre", keywords: ["drama", "performing arts"] },
  { name: "Dumbbell", label: "Dumbbell", keywords: ["physical education", "pe", "fitness", "sport"] },
  { name: "Laptop", label: "Laptop", keywords: ["computer", "technology", "ict"] },
  { name: "Code", label: "Code", keywords: ["programming", "computing"] },
  { name: "Wrench", label: "Wrench", keywords: ["technical", "industrial arts", "vocational"] },
  { name: "Utensils", label: "Utensils", keywords: ["home economics", "food", "cooking"] },
  { name: "Briefcase", label: "Briefcase", keywords: ["business", "commerce", "career"] },
  { name: "Coins", label: "Coins", keywords: ["economics", "accounting", "money"] },
  // ... complete to about 60: GraduationCap, Pencil, PenTool, Library, Sigma, Ruler, Dna, Earth, Map, Scroll,
  // Hourglass, Church, Heart, HandHeart, Mic, Guitar, Piano, Brush, Camera, Film, Trophy, Activity, Bike, Apple,
  // ChefHat, Monitor, Cpu, Cog, Hammer, Lightbulb, Puzzle, Users, Newspaper, Notebook, Sprout, Compass, Rocket,
  // Shapes, Star, Sun
] as const;

export const DEFAULT_CATEGORY_ICON = "BookOpen";
export const DEFAULT_CATEGORY_COLOUR = CategoryColour.Brand;
```
Every `name` must exist in the installed `lucide-react`; ticket 103 and site 36 build `Record<CategoryIconName, LucideIcon>` maps, so a missing name fails `tsc` there. Keep the list free of aliases (use `Earth` or `Globe`, not both for the same meaning).

## `categoryStyle.types.ts`
```ts
export type CategoryIconName = (typeof CATEGORY_ICONS)[number]["name"];
export interface CategoryStyle { icon: string | null; colour: string | null }
export interface ResolvedCategoryStyle { icon: CategoryIconName; colour: CategoryColour }
```

## `categoryStyle.utils.ts`
Signatures (one params object where more than one argument):
```ts
export const resolveCategoryIcon = (name: string | null | undefined): CategoryIconName
export const resolveCategoryColour = (value: string | null | undefined): CategoryColour
export const resolveCategoryStyle = (style: CategoryStyle): ResolvedCategoryStyle
export const searchCategoryIcons = (query: string): readonly CategoryIconEntry[]
export const getNextCategoryColour = (used: ReadonlyArray<string | null>): CategoryColour
```
`CategoryIconEntry` is the list element type, exported from the types file.

## Commands
```
pnpm -r typecheck
```
Tests are paused; no test files.
