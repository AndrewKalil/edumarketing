import { useCallback, useMemo } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";

import { useSchoolDetails } from "~hooks";
import { useDraftStatus, useOverlayRows } from "~providers";
import {
  SCHOOL_YEARS_QUERY_KEYS,
  SCHOOL_YEARS_TABLE,
  SchoolYearField,
  getSchoolYears,
} from "~services";
import type { SchoolYear } from "~services";

// The school's two year settings as the admin sees them: live rows plus my draft.
export const useSchoolYearSettings = () => {
  const { schoolId, profile, isLoading: isProfileLoading } = useSchoolDetails();
  const { enqueue } = useDraftStatus();

  const { data: liveYears, isLoading: isYearsLoading } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const stableLiveYears = useMemo(() => liveYears ?? [], [liveYears]);
  const yearRows = useOverlayRows<SchoolYear>({ liveRows: stableLiveYears, tableName: SCHOOL_YEARS_TABLE, keyField: "id" });

  const years = useMemo(
    () => yearRows.map((overlayRow) => overlayRow.row).filter((year) => !year.archivedAt),
    [yearRows],
  );

  // Only one year may be current, so the old one is switched off first, in the same atomic batch.
  const onCurrentYearChangeHandler = useCallback(
    (yearId: string) => {
      const toChange = (rowId: string, value: boolean) => ({
        op: ChangeOp.Update,
        tableName: SCHOOL_YEARS_TABLE,
        rowId,
        field: SchoolYearField.IsCurrent,
        value,
      });
      const switchedOff = years.filter((year) => year.isCurrent && year.id !== yearId).map((year) => toChange(year.id, false));
      enqueue({ changes: [...switchedOff, toChange(yearId, true)], isBatch: true });
    },
    [years, enqueue],
  );

  return {
    isLoading: isProfileLoading || isYearsLoading,
    schoolId,
    years,
    admissionsYearLabel: profile?.admissionsYearLabel ?? null,
    onCurrentYearChangeHandler,
  };
};
