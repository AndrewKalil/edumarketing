import type { Achievement } from "~services";

// What a new achievement needs before it is written to the draft.
export interface NewAchievementValues {
  title: string;
  yearLabel: string;
}

export interface AchievementDialogProps {
  // The achievement being edited, or null while the dialog is closed or making a new one.
  entry: Achievement | null;
  // Open for an achievement that is not in the draft yet: it is created once it has a title and a year.
  isCreating: boolean;
  onCreate: (values: NewAchievementValues) => void;
  // Every achievement, archived included: the featured count and the years already in use come from them.
  achievements: Achievement[];
  isNewAchievement: boolean;
  onClose: () => void;
  onArchive: (achievementId: string) => void;
  onRestore: (achievementId: string) => void;
  onDelete: (achievementId: string) => void;
}
