import { useMemo } from "react";

import { DIVISIONS_QUERY_KEYS, DIVISIONS_TABLE, getDivisions } from "~services";
import type { Division } from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { useOverlayTable } from "../useOverlayTable";
import { getDivisionOptions, normalizeDivision } from "./useDivisions.utils";

// The school's divisions as I see them (live plus my draft, archived hidden), with select options for the tree.
export const useDivisions = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { rows: divisions, newRowIds, isLoading } = useOverlayTable<Division>({
    tableName: DIVISIONS_TABLE,
    schoolId,
    queryKey: DIVISIONS_QUERY_KEYS.list(schoolId),
    queryFn: () => getDivisions(schoolId),
    normalize: normalizeDivision,
  });
  const divisionOptions = useMemo(() => getDivisionOptions(divisions), [divisions]);

  return { divisions, divisionOptions, newRowIds, isLoading };
};
