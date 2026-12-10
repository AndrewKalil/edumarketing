import type { Achievement } from "~services";

export interface AchievementDialogHeaderProps {
  entry: Achievement;
  isNewAchievement: boolean;
  onArchive: () => void;
  onRestore: (achievementId: string) => void;
  onDelete: () => void;
}
