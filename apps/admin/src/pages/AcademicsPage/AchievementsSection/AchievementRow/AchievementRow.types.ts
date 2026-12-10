import type { AchievementEntry } from "../AchievementsSection.types";

export interface AchievementRowProps {
  entry: AchievementEntry;
  isReadOnly: boolean;
  isArchivedView: boolean;
  // Hides the row's tools until it is hovered or focused; supplied by the year group's styles.
  toolClassName: string;
  onOpen: (achievementId: string) => void;
  onArchive: (achievementId: string) => void;
  onRestore: (achievementId: string) => void;
}
