import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { countBy } from "ramda";

import { DASHBOARD_QUERY_KEYS, getPlatformOverview } from "~services";

// Schools, plans and storage are real. Health and backup have no source yet, so the card shows "Unknown" for them.
export const usePlatformOverview = () => {
  const { data: schools, isLoading, isError } = useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.platform,
    queryFn: getPlatformOverview,
  });

  const plans = useMemo(() => countBy((school) => school.plan, schools ?? []), [schools]);

  return { schools, plans, isLoading, isError };
};
