import { useCallback } from "react";

import { countNeedingConfirmation, getNextSortOrder } from "~components";
import { useAutosaveRow, useCurrentSchool, useSchoolDetails } from "~hooks";
import { ADMISSIONS_QUERY_KEYS, ADMISSION_DATES_TABLE, getAdmissionDates } from "~services";

import { DATE_COLUMNS } from "../AdmissionsPage.constants";
import { getNewDateValues, normalizeAdmissionDate } from "../AdmissionsPage.utils";
import { useAdmissionTable } from "./useAdmissionTable";

// Key dates, and the counts the topbar shows. The topbar plus adds a date.
export const useDatesSection = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();
  const { createRow } = useAutosaveRow();

  const dates = useAdmissionTable({
    tableName: ADMISSION_DATES_TABLE,
    schoolId,
    queryKey: ADMISSIONS_QUERY_KEYS.dates(schoolId),
    queryFn: () => getAdmissionDates(schoolId),
    normalize: normalizeAdmissionDate,
  });

  const onAddHandler = useCallback(
    () => createRow({ tableName: ADMISSION_DATES_TABLE, initialValues: getNewDateValues(getNextSortOrder(dates.rows)) }),
    [createRow, dates.rows],
  );

  return {
    isLoading: dates.isLoading,
    dates,
    itemCount: dates.rows.length,
    unconfirmedCount: countNeedingConfirmation({ rows: dates.rows, columns: DATE_COLUMNS, details }),
    onAddHandler,
  };
};
