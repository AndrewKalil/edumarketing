export enum CategoryBadgeSize {
  Small = "small",
  Large = "large",
}

export const CATEGORY_BADGE_ICON_SIZES: Record<CategoryBadgeSize, number> = {
  [CategoryBadgeSize.Small]: 16,
  [CategoryBadgeSize.Large]: 26,
};
