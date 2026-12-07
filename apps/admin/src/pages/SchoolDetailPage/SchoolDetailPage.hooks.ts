import { useCallback, useMemo } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { message } from "antd";
import { useParams } from "react-router-dom";

import { SCHOOL_SLUG_PARAM } from "~constants";
import { useSetPageTitle } from "~hooks";
import {
  getPlatformSchools,
  PLATFORM_QUERY_KEYS,
  setPrimaryHostname,
  setSchoolActive,
  setSchoolPlan,
} from "~services";
import type { SchoolPlan } from "~services";

import { SCHOOL_DETAIL_COPY } from "./SchoolDetailPage.constants";

// Platform writes are direct: every change here applies at once and the list refreshes.
export const useSchoolDetailPage = () => {
  const params = useParams();
  const schoolSlug = params[SCHOOL_SLUG_PARAM] ?? "";
  const queryClient = useQueryClient();

  const { data: schools, isLoading, isError } = useQuery({
    queryKey: PLATFORM_QUERY_KEYS.schools,
    queryFn: getPlatformSchools,
    refetchOnWindowFocus: false,
  });
  const school = useMemo(() => schools?.find((candidate) => candidate.slug === schoolSlug) ?? null, [schools, schoolSlug]);
  useSetPageTitle(school?.name ?? "");

  const onSettled = useCallback(
    () => queryClient.invalidateQueries({ queryKey: PLATFORM_QUERY_KEYS.all }),
    [queryClient],
  );
  const onError = useCallback((error: Error) => void message.error(error.message), []);

  const { mutate: changePlan, isPending: isPlanPending } = useMutation({
    mutationFn: (plan: SchoolPlan) => setSchoolPlan({ schoolId: school?.schoolId ?? "", plan }),
    onSuccess: () => void message.success(SCHOOL_DETAIL_COPY.planSaved),
    onError,
    onSettled,
  });

  const { mutateAsync: changeHostnameAsync } = useMutation({
    mutationFn: (hostname: string) =>
      setPrimaryHostname({
        schoolId: school?.schoolId ?? "",
        currentHostname: school?.primaryHostname ?? null,
        hostname,
      }),
    onSuccess: () => void message.success(SCHOOL_DETAIL_COPY.hostnameSaved),
    onSettled,
  });

  const { mutate: changeActive, isPending: isActivePending } = useMutation({
    mutationFn: (isActive: boolean) => setSchoolActive({ schoolId: school?.schoolId ?? "", isActive }).then(() => isActive),
    onSuccess: (isActive) =>
      void message.success(isActive ? SCHOOL_DETAIL_COPY.turnedOn : SCHOOL_DETAIL_COPY.turnedOff),
    onError,
    onSettled,
  });

  return { school, isLoading, isError, isPlanPending, isActivePending, changePlan, changeHostnameAsync, changeActive };
};
