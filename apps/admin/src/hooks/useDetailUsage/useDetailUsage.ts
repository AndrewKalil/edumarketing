import { useMemo } from "react";
import { useQueries } from "@tanstack/react-query";
import type { DraftChange, SchoolDetailKey } from "@edumarketing/domain";

import { useCurrentSchool } from "../useCurrentSchool";
import { DETAIL_USAGE_SOURCES } from "./useDetailUsage.constants";
import { countDetailUsage } from "./useDetailUsage.utils";
import type { DetailUsage } from "./useDetailUsage.types";

// For each detail, how many list items link to it, by list, with the reviewed draft applied.
export const useDetailUsage = (changes: DraftChange[], isEnabled: boolean): Record<SchoolDetailKey, DetailUsage[]> => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const results = useQueries({
    queries: DETAIL_USAGE_SOURCES.map((source) => ({
      queryKey: source.getQueryKey(schoolId),
      queryFn: () => source.getRows(schoolId),
      enabled: isEnabled && schoolId !== "",
      refetchOnWindowFocus: false,
    })),
  });

  // A part count would mislead the publisher, so nothing is counted until every list has loaded.
  const isLoaded = results.every((result) => result.data !== undefined);
  const liveRows = results.map((result) => result.data);

  return useMemo(
    () =>
      countDetailUsage({
        sources: isLoaded ? DETAIL_USAGE_SOURCES : [],
        liveRows: liveRows.map((rows) => rows ?? []),
        changes,
      }),
    // The list of results is new on every render; each list's data is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [isLoaded, changes, ...liveRows],
  );
};
