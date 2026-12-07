import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";

import { SECTION_LABELS } from "~services";
import type { ActivityFilters, ActivitySection } from "~services";

import { ACTIVITY_PARAMS } from "../ActivityPage.constants";
import { isActivitySection } from "../ActivityPage.utils";

const SECTIONS = Object.keys(SECTION_LABELS) as ActivitySection[];

// Filters are URL state so a filtered view can be shared or refreshed.
export const useActivityParams = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const sectionParam = searchParams.get(ACTIVITY_PARAMS.section);

  const filters: ActivityFilters = useMemo(
    () => ({
      section: isActivitySection(sectionParam, SECTIONS) ? sectionParam : null,
      userId: searchParams.get(ACTIVITY_PARAMS.person),
      fromDate: searchParams.get(ACTIVITY_PARAMS.from),
      toDate: searchParams.get(ACTIVITY_PARAMS.to),
    }),
    [searchParams, sectionParam],
  );

  const setParam = useCallback(
    (options: { key: string; value: string | null }) =>
      setSearchParams((previous) => {
        const next = new URLSearchParams(previous);
        if (options.value) next.set(options.key, options.value);
        else next.delete(options.key);
        return next;
      }),
    [setSearchParams],
  );

  const clearFilters = useCallback(() => setSearchParams(new URLSearchParams()), [setSearchParams]);

  return { filters, setParam, clearFilters };
};
