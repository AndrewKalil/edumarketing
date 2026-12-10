import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useOverlayTable, useSchoolDetails } from "~hooks";
import { ABOUT_QUERY_KEYS, ABOUT_REASONS_TABLE, getReasons } from "~services";

import { REASON_COLUMNS } from "../AboutPage.constants";
import { getNewReasonValues, normalizeReason } from "../AboutPage.utils";

// The reasons families choose the school, and the counts the topbar shows. The topbar plus adds a row.
export const useWhyUsSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const list = useOverlayTable({
    tableName: ABOUT_REASONS_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.reasons(schoolId),
    queryFn: () => getReasons(schoolId),
    normalize: normalizeReason,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: ABOUT_REASONS_TABLE, initialValues: getNewReasonValues(getNextSortOrder(list.rows)) }),
    [createRow, list.rows],
  );

  return {
    isLoading: list.isLoading,
    list,
    itemCount: list.rows.length,
    unconfirmedCount: countNeedingConfirmation({ rows: list.rows, columns: REASON_COLUMNS, details }),
    onAddHandler,
  };
};
