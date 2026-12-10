import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useOverlayTable, useSchoolDetails } from "~hooks";
import { ABOUT_QUERY_KEYS, HISTORY_ITEMS_TABLE, getHistoryItems } from "~services";

import { HISTORY_COLUMNS } from "../AboutPage.constants";
import { getNewHistoryItemValues, normalizeHistoryItem } from "../AboutPage.utils";

// The history moments, and the counts the topbar shows. The topbar plus adds a row.
export const useHistorySection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const list = useOverlayTable({
    tableName: HISTORY_ITEMS_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.history(schoolId),
    queryFn: () => getHistoryItems(schoolId),
    normalize: normalizeHistoryItem,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: HISTORY_ITEMS_TABLE, initialValues: getNewHistoryItemValues(getNextSortOrder(list.rows)) }),
    [createRow, list.rows],
  );

  return {
    isLoading: list.isLoading,
    list,
    itemCount: list.rows.length,
    unconfirmedCount: countNeedingConfirmation({ rows: list.rows, columns: HISTORY_COLUMNS, details }),
    onAddHandler,
  };
};
