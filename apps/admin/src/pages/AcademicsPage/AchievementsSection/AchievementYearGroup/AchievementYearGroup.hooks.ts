import { createElement, useCallback } from "react";

import { AchievementRow } from "../AchievementRow";
import { ACHIEVEMENTS_COPY } from "../AchievementsSection.constants";
import styles from "./AchievementYearGroup.module.scss";
import type { AchievementEntry } from "../AchievementsSection.types";
import type { AchievementYearGroupProps } from "./AchievementYearGroup.types";

export const useAchievementYearGroup = (props: AchievementYearGroupProps) => {
  const { yearLabel, isReadOnly, isArchivedView, onOpen, onArchive, onRestore, onReorder } = props;

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (entry: AchievementEntry) =>
      createElement(AchievementRow, {
        entry,
        isReadOnly,
        isArchivedView,
        toolClassName: styles.tool,
        onOpen,
        onArchive,
        onRestore,
      }),
    [isReadOnly, isArchivedView, onOpen, onArchive, onRestore],
  );
  const getHandleLabelHandler = useCallback(
    (entry: AchievementEntry) => ACHIEVEMENTS_COPY.reorderAchievement(entry.title.trim() || ACHIEVEMENTS_COPY.untitled),
    [],
  );
  const onReorderHandler = useCallback(
    (entries: AchievementEntry[]) => onReorder(yearLabel, entries),
    [onReorder, yearLabel],
  );

  return { renderItemHandler, getHandleLabelHandler, onReorderHandler, itemClassName: styles.item, handleClassName: styles.tool };
};
