import { useCallback } from "react";
import { useQuery } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";

import { AppRoute } from "~constants";
import { useSetPageTitle } from "~hooks";
import { getPlatformSchools, PLATFORM_QUERY_KEYS } from "~services";

import { SCHOOLS_PAGE_COPY } from "./SchoolsPage.constants";

export const useSchoolsPage = () => {
  useSetPageTitle(SCHOOLS_PAGE_COPY.title);
  const navigate = useNavigate();

  const { data: schools, isLoading, isError } = useQuery({
    queryKey: PLATFORM_QUERY_KEYS.schools,
    queryFn: getPlatformSchools,
    refetchOnWindowFocus: false,
  });

  const onCreateHandler = useCallback(() => navigate(AppRoute.PlatformSchoolNew), [navigate]);

  return { schools: schools ?? [], isLoading, isError, onCreateHandler };
};
