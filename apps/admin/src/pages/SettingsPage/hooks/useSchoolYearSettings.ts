import { useCallback, useMemo } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import type { SchoolProfile } from "@edumarketing/domain";

import { useCurrentSchool } from "~hooks";
import { useDraftStatus, useOverlayRows } from "~providers";
import {
  SCHOOL_PROFILES_TABLE,
  SCHOOL_PROFILE_QUERY_KEYS,
  SCHOOL_YEARS_QUERY_KEYS,
  SCHOOL_YEARS_TABLE,
  SchoolYearField,
  getSchoolProfile,
  getSchoolYears,
} from "~services";
import type { SchoolYear } from "~services";

// The school's two year settings as the admin sees them: live rows plus my draft.
export const useSchoolYearSettings = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { enqueue } = useDraftStatus();

  const { data: liveProfile, isLoading: isProfileLoading } = useQuery({
    queryKey: SCHOOL_PROFILE_QUERY_KEYS.bySchool(schoolId),
    queryFn: () => getSchoolProfile(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const { data: liveYears, isLoading: isYearsLoading } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });

  const liveProfiles = useMemo(() => (liveProfile ? [liveProfile] : []), [liveProfile]);
  const stableLiveYears = useMemo(() => liveYears ?? [], [liveYears]);
  const profileRows = useOverlayRows<SchoolProfile>({
    liveRows: liveProfiles,
    tableName: SCHOOL_PROFILES_TABLE,
    keyField: "schoolId",
  });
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
    admissionsYearLabel: profileRows[0]?.row.admissionsYearLabel ?? null,
    onCurrentYearChangeHandler,
  };
};
