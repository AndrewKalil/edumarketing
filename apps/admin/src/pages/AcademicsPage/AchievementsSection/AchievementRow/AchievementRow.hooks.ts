import { useCallback } from "react";

import type { AchievementRowProps } from "./AchievementRow.types";

export const useAchievementRow = (props: AchievementRowProps) => {
  const { entry, onOpen, onArchive, onRestore } = props;
  const achievementId = entry.id;

  const onOpenHandler = useCallback(() => onOpen(achievementId), [onOpen, achievementId]);
  const onArchiveHandler = useCallback(() => onArchive(achievementId), [onArchive, achievementId]);
  const onRestoreHandler = useCallback(() => onRestore(achievementId), [onRestore, achievementId]);

  return { onOpenHandler, onArchiveHandler, onRestoreHandler };
};
