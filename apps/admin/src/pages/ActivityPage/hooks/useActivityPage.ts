import { useCallback, useMemo } from "react";
import { skipToken, useInfiniteQuery, useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { ACTIVITY_QUERY_KEYS, getActivityPage, getActivityPeople } from "~services";
import type { ActivityPage } from "~services";

import { hasActivityFilters } from "../ActivityPage.utils";
import { useActivityParams } from "./useActivityParams";

const EMPTY_PAGE_LIST: ActivityPage[] = [];

export const useActivityPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id;
  const timezone = school?.timezone ?? "UTC";
  const { filters, setParam, clearFilters } = useActivityParams();

  const { data, isLoading, isError, hasNextPage, isFetchingNextPage, fetchNextPage } = useInfiniteQuery({
    queryKey: ACTIVITY_QUERY_KEYS.feed(schoolId, JSON.stringify(filters)),
    queryFn: schoolId
      ? ({ pageParam }) => getActivityPage({ schoolId, timezone, filters, cursor: pageParam })
      : skipToken,
    initialPageParam: null as number | null,
    getNextPageParam: (lastPage) => lastPage.nextCursor,
    refetchOnWindowFocus: false,
  });

  const { data: people = [] } = useQuery({
    queryKey: ACTIVITY_QUERY_KEYS.people(schoolId),
    queryFn: schoolId ? () => getActivityPeople(schoolId) : skipToken,
    refetchOnWindowFocus: false,
  });

  const pages = data?.pages ?? EMPTY_PAGE_LIST;
  // Pages are older and older, so ids never repeat; joining the lookups keeps one map for the whole list.
  const entries = useMemo(() => pages.flatMap((page) => page.entries), [pages]);
  const actorNames = useMemo(() => Object.assign({}, ...pages.map((page) => page.actorNames)) as Record<string, string>, [pages]);
  const titles = useMemo(() => Object.assign({}, ...pages.map((page) => page.titles)) as Record<string, string>, [pages]);

  const onLoadMoreHandler = useCallback(() => void fetchNextPage(), [fetchNextPage]);

  return {
    timezone,
    filters,
    isFiltered: hasActivityFilters(filters),
    people,
    entries,
    actorNames,
    titles,
    isLoading,
    isError,
    hasNextPage,
    isFetchingNextPage,
    onLoadMoreHandler,
    setParam,
    clearFilters,
  };
};
