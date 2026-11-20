import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import type { LunchDay, LunchItem, LunchWeek } from "@edumarketing/domain";

import { useOverlayRows } from "~providers";
import {
  LUNCH_DAYS_TABLE,
  LUNCH_ITEMS_TABLE,
  LUNCH_QUERY_KEYS,
  LUNCH_WEEKS_TABLE,
  getLunchDays,
  getLunchItems,
  getLunchWeeks,
} from "~services";

import { useCurrentSchool } from "../useCurrentSchool";
import { toLunchWeekViews } from "./useLunchOverlay.utils";
import type { UseLunchOverlayResult } from "./useLunchOverlay.types";

// Live lunch rows plus my draft: what the Lunch screen shows. A week with no menu has no rows at all.
export const useLunchOverlay = (): UseLunchOverlayResult => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const isEnabled = schoolId !== "";

  const { data: liveWeeks = [], isLoading: isLoadingWeeks } = useQuery({
    queryKey: LUNCH_QUERY_KEYS.weeks(schoolId),
    queryFn: () => getLunchWeeks(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: liveDays = [], isLoading: isLoadingDays } = useQuery({
    queryKey: LUNCH_QUERY_KEYS.days(schoolId),
    queryFn: () => getLunchDays(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });
  const { data: liveItems = [], isLoading: isLoadingItems } = useQuery({
    queryKey: LUNCH_QUERY_KEYS.items(schoolId),
    queryFn: () => getLunchItems(schoolId),
    enabled: isEnabled,
    refetchOnWindowFocus: false,
  });

  const weekRows = useOverlayRows<LunchWeek>({ liveRows: liveWeeks, tableName: LUNCH_WEEKS_TABLE, keyField: "id" });
  const dayRows = useOverlayRows<LunchDay>({ liveRows: liveDays, tableName: LUNCH_DAYS_TABLE, keyField: "id" });
  const itemRows = useOverlayRows<LunchItem>({ liveRows: liveItems, tableName: LUNCH_ITEMS_TABLE, keyField: "id" });

  const weeks = useMemo(() => toLunchWeekViews({ weekRows, dayRows, itemRows }), [weekRows, dayRows, itemRows]);

  return { weeks, isLoading: isLoadingWeeks || isLoadingDays || isLoadingItems };
};
