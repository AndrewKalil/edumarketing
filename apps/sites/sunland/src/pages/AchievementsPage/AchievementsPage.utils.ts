import { AchievementKind, groupByYearLabel, mergeAchievementFeed, pickFeatured } from "@edumarketing/domain";

import { getAchievements, getHonours } from "~services";

import { AchievementFilter } from "./AchievementsPage.constants";
import type { AchievementsData, AchievementsView } from "./AchievementsPage.types";

export const getAchievementsPageData = async (): Promise<AchievementsData> => {
  const [achievements, honours] = await Promise.all([getAchievements(), getHonours()]);
  return { achievements, honours };
};

const FILTER_KINDS: Record<AchievementFilter, AchievementKind | null> = {
  [AchievementFilter.All]: null,
  [AchievementFilter.Academic]: AchievementKind.Academic,
  [AchievementFilter.Athletics]: AchievementKind.Athletics,
};

export const getAchievementsView = (data: AchievementsData | undefined, filter: AchievementFilter): AchievementsView => {
  const achievements = data?.achievements ?? [];
  const honours = data?.honours ?? [];
  const kind = FILTER_KINDS[filter];
  const feed = mergeAchievementFeed(achievements, honours).filter((item) => kind === null || item.kind === kind);
  return {
    highlights: pickFeatured(achievements),
    isEmpty: achievements.length === 0 && honours.length === 0,
    groups: groupByYearLabel(feed),
  };
};
