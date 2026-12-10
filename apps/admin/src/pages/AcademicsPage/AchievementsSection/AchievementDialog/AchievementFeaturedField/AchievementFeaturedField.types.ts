import type { Achievement } from "~services";

export interface AchievementFeaturedFieldProps {
  achievement: Achievement;
  featuredCount: number;
  featuredMax: number;
  // True when the cap is reached and this achievement is not one of the featured.
  isBlocked: boolean;
}
