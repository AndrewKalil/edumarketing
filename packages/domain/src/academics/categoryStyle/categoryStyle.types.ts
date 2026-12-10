import type { CATEGORY_ICONS, CategoryColour } from "./categoryStyle.constants";

export type CategoryIconEntry = (typeof CATEGORY_ICONS)[number];
export type CategoryIconName = CategoryIconEntry["name"];

export interface CategoryStyle {
  icon: string | null;
  colour: string | null;
}

export interface ResolvedCategoryStyle {
  icon: CategoryIconName;
  colour: CategoryColour;
}
