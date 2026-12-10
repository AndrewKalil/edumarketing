import { useCallback } from "react";

import type { AchievementDialogHeaderProps } from "./AchievementDialogHeader.types";

export const useAchievementDialogHeader = (props: AchievementDialogHeaderProps) => {
  const { entry, onRestore } = props;

  const entryId = entry?.id ?? "";
  const onRestoreHandler = useCallback(() => onRestore(entryId), [onRestore, entryId]);

  return { onRestoreHandler };
};
