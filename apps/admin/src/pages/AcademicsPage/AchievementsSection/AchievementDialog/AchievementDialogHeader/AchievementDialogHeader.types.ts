import type { Achievement } from "~services";

export interface AchievementDialogHeaderProps {
  // Null while a new achievement is not in the draft yet.
  entry: Achievement | null;
  isNewAchievement: boolean;
  onArchive: () => void;
  onRestore: (achievementId: string) => void;
  onDelete: () => void;
}
