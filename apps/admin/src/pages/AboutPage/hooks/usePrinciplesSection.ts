import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useOverlayTable, useSchoolDetails } from "~hooks";
import { ABOUT_QUERY_KEYS, PRINCIPLES_TABLE, getPrinciples } from "~services";

import { PRINCIPLE_COLUMNS } from "../AboutPage.constants";
import { getNewPrincipleValues, normalizePrinciple } from "../AboutPage.utils";

// The principles, and the counts the topbar shows. The topbar plus adds a row.
export const usePrinciplesSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const list = useOverlayTable({
    tableName: PRINCIPLES_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.principles(schoolId),
    queryFn: () => getPrinciples(schoolId),
    normalize: normalizePrinciple,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: PRINCIPLES_TABLE, initialValues: getNewPrincipleValues(getNextSortOrder(list.rows)) }),
    [createRow, list.rows],
  );

  return {
    isLoading: list.isLoading,
    list,
    itemCount: list.rows.length,
    unconfirmedCount: countNeedingConfirmation({ rows: list.rows, columns: PRINCIPLE_COLUMNS, details }),
    onAddHandler,
  };
};
