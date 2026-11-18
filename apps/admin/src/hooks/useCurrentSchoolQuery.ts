import { useQuery } from "@tanstack/react-query";

import { getSchoolBySlug, SCHOOLS_QUERY_KEYS } from "~services";

export const useCurrentSchoolQuery = (schoolSlug: string) =>
  useQuery({
    queryKey: SCHOOLS_QUERY_KEYS.bySlug(schoolSlug),
    queryFn: () => getSchoolBySlug(schoolSlug),
    refetchOnWindowFocus: false,
  });
