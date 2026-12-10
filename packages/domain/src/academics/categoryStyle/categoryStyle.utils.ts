import {
  CATEGORY_ICONS,
  CategoryColour,
  DEFAULT_CATEGORY_COLOUR,
  DEFAULT_CATEGORY_ICON,
} from "./categoryStyle.constants";
import type {
  CategoryIconEntry,
  CategoryIconName,
  CategoryStyle,
  ResolvedCategoryStyle,
} from "./categoryStyle.types";

const NEXT_COLOUR_ORDER: readonly CategoryColour[] = Object.values(CategoryColour).filter(
  (colour) => colour !== CategoryColour.Brand,
);

export const resolveCategoryIcon = (name: string | null | undefined): CategoryIconName =>
  CATEGORY_ICONS.find((entry) => entry.name === name)?.name ?? DEFAULT_CATEGORY_ICON;

export const resolveCategoryColour = (value: string | null | undefined): CategoryColour =>
  Object.values(CategoryColour).find((colour) => colour === value) ?? DEFAULT_CATEGORY_COLOUR;

export const resolveCategoryStyle = (style: CategoryStyle): ResolvedCategoryStyle => ({
  icon: resolveCategoryIcon(style.icon),
  colour: resolveCategoryColour(style.colour),
});

export const searchCategoryIcons = (query: string): readonly CategoryIconEntry[] => {
  const needle = query.trim().toLowerCase();
  if (needle === "") {
    return CATEGORY_ICONS;
  }
  const isLabelPrefix = (entry: CategoryIconEntry) => entry.label.toLowerCase().startsWith(needle);
  const matches = CATEGORY_ICONS.filter(
    (entry) =>
      entry.label.toLowerCase().includes(needle) ||
      entry.keywords.some((keyword) => keyword.includes(needle)),
  );
  return [...matches.filter(isLabelPrefix), ...matches.filter((entry) => !isLabelPrefix(entry))];
};

export const getNextCategoryColour = (used: ReadonlyArray<string | null>): CategoryColour =>
  NEXT_COLOUR_ORDER.find((colour) => !used.includes(colour)) ?? NEXT_COLOUR_ORDER[0];
