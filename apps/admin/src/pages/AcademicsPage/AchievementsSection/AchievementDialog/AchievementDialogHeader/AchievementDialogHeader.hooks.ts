import { useCallback } from "react";

import type { AchievementDialogHeaderProps } from "./AchievementDialogHeader.types";

export const useAchievementDialogHeader = (props: AchievementDialogHeaderProps) => {
  const { entry, onRestore } = props;

  const onRestoreHandler = useCallback(() => onRestore(entry.id), [onRestore, entry.id]);

  return { onRestoreHandler };
};
