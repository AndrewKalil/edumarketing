import type { Achievement } from "~services";

export interface AchievementDialogProps {
  // The achievement being edited, or null while the dialog is closed.
  entry: Achievement | null;
  // Every achievement, archived included: the featured count and the years already in use come from them.
  achievements: Achievement[];
  isNewAchievement: boolean;
  onClose: () => void;
  onArchive: (achievementId: string) => void;
  onRestore: (achievementId: string) => void;
  onDelete: (achievementId: string) => void;
}
