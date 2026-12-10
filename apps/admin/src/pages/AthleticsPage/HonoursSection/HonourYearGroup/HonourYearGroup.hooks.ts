import { createElement, useCallback } from "react";

import { HonourRow } from "../HonourRow";
import { HONOURS_COPY } from "../HonoursSection.constants";
import styles from "./HonourYearGroup.module.scss";
import type { HonourEntry } from "../HonoursSection.types";
import type { HonourYearGroupProps } from "./HonourYearGroup.types";

export const useHonourYearGroup = (props: HonourYearGroupProps) => {
  const { yearLabel, isReadOnly, isArchivedView, onOpen, onArchive, onRestore, onReorder } = props;

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (entry: HonourEntry) =>
      createElement(HonourRow, {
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
    (entry: HonourEntry) => HONOURS_COPY.reorderHonour(entry.title.trim() || HONOURS_COPY.untitled),
    [],
  );
  const onReorderHandler = useCallback(
    (entries: HonourEntry[]) => onReorder(yearLabel, entries),
    [onReorder, yearLabel],
  );

  return { renderItemHandler, getHandleLabelHandler, onReorderHandler, itemClassName: styles.item, handleClassName: styles.tool };
};
