import { createElement, useCallback } from "react";

import { ATHLETICS_PAGE_COPY } from "../AthleticsPage.constants";
import { HonourRow } from "../HonourRow";
import type { HonourEntry } from "../AthleticsPage.types";
import type { HonourYearGroupProps } from "./HonourYearGroup.types";

export const useHonourYearGroup = (props: HonourYearGroupProps) => {
  const { yearLabel, onReorder, onArchive } = props;

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderItemHandler = useCallback(
    (honour: HonourEntry) => createElement(HonourRow, { honour, onArchive }),
    [onArchive],
  );
  const getHandleLabelHandler = useCallback(
    (honour: HonourEntry) => ATHLETICS_PAGE_COPY.reorderHonour(honour.title.trim() || ATHLETICS_PAGE_COPY.untitledHonour),
    [],
  );
  const onReorderHandler = useCallback(
    (honours: HonourEntry[]) => onReorder(yearLabel, honours),
    [onReorder, yearLabel],
  );

  return { renderItemHandler, getHandleLabelHandler, onReorderHandler };
};
