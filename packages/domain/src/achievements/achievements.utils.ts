import { YEAR_LABEL_DASH, YEAR_LABEL_DASH_PATTERN, YEAR_LABEL_START_PATTERN, ACHIEVEMENTS_FEATURED_MAX } from "./achievements.constants";
import { AchievementKind } from "./achievements.types";
import type {
  Achievement,
  AchievementFeedItem,
  PublicAchievement,
  PublicHonourSource,
  YearLabelGroup,
  YearLabelSource,
} from "./achievements.types";

// "2025-26" and "2025–26" are the same label; whitespace around it does not count.
export const normaliseYearLabel = (label: string): string => label.trim().replace(YEAR_LABEL_DASH_PATTERN, YEAR_LABEL_DASH);

export const getYearLabelStart = (label: string): number | null => {
  const match = YEAR_LABEL_START_PATTERN.exec(label);
  return match ? Number(match[0]) : null;
};

// Dated labels first, newest first (a plain "2023" sits before "2022–23", its range starting a year earlier);
// labels with no year after them in the order they first appear.
const compareYearLabels = (first: string, second: string): number => {
  const firstStart = getYearLabelStart(first);
  const secondStart = getYearLabelStart(second);
  if (firstStart !== null && secondStart !== null) {
    return secondStart !== firstStart ? secondStart - firstStart : first.localeCompare(second);
  }
  if (firstStart !== null) return -1;
  if (secondStart !== null) return 1;
  return 0;
};

// Groups by normalised label. Items keep the order they arrive in; groups are ordered newest first.
export const groupByYearLabel = <TItem extends YearLabelSource>(items: TItem[]): YearLabelGroup<TItem>[] => {
  const groups = new Map<string, TItem[]>();
  for (const item of items) {
    const key = normaliseYearLabel(item.yearLabel);
    const group = groups.get(key);
    if (group) group.push(item);
    else groups.set(key, [item]);
  }
  return [...groups.entries()]
    .sort(([first], [second]) => compareYearLabels(first, second))
    .map(([yearLabel, groupItems]) => ({ yearLabel, items: groupItems }));
};

const bySortOrder = (first: { sortOrder: number }, second: { sortOrder: number }): number => first.sortOrder - second.sortOrder;

// The public ledger: academic achievements, then athletics honours, each in its own sort order. Grouping keeps that
// order inside a year, so academic items come first.
export const mergeAchievementFeed = (
  achievements: PublicAchievement[],
  honours: PublicHonourSource[],
): AchievementFeedItem[] => [
  ...[...achievements].sort(bySortOrder).map(
    (achievement): AchievementFeedItem => ({ ...achievement, kind: AchievementKind.Academic }),
  ),
  ...[...honours].sort(bySortOrder).map(
    (honour): AchievementFeedItem => ({
      id: honour.id,
      kind: AchievementKind.Athletics,
      yearLabel: honour.yearLabel,
      title: honour.title,
      description: honour.description,
      isFeatured: honour.isFeatured,
      sortOrder: honour.sortOrder,
      imagePath: honour.imagePath,
      imageAlt: honour.imageAlt,
      imagePosition: honour.imagePosition,
    }),
  ),
];

// The photo highlights: featured, with a photo, at most ACHIEVEMENTS_FEATURED_MAX, in list order.
export const pickFeatured = <TItem extends Pick<PublicAchievement, "isFeatured" | "imagePath" | "sortOrder">>(
  achievements: TItem[],
): TItem[] =>
  [...achievements]
    .sort(bySortOrder)
    .filter((achievement) => achievement.isFeatured && Boolean(achievement.imagePath))
    .slice(0, ACHIEVEMENTS_FEATURED_MAX);

// Labels already in use, newest first, without duplicates. The admin offers them as year suggestions.
export const getYearLabelSuggestions = (
  usedLabels: string[],
  currentYearLabel: string | null,
): string[] => {
  const labels = new Map<string, string>();
  for (const label of [...(currentYearLabel ? [currentYearLabel] : []), ...usedLabels]) {
    const key = normaliseYearLabel(label);
    if (key && !labels.has(key)) labels.set(key, key);
  }
  const [current] = currentYearLabel ? [normaliseYearLabel(currentYearLabel)] : [];
  return [...labels.keys()].sort((first, second) => {
    if (first === current) return -1;
    if (second === current) return 1;
    return compareYearLabels(first, second);
  });
};

export const isFeaturedLimitReached = (achievements: Pick<Achievement, "isFeatured" | "archivedAt">[]): boolean =>
  achievements.filter((achievement) => achievement.isFeatured && achievement.archivedAt === null).length >=
  ACHIEVEMENTS_FEATURED_MAX;
