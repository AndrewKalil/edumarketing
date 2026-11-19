import { useCallback, useMemo } from "react";
import { EventCategory, groupEventsByMonth } from "@edumarketing/domain";
import { useQuery } from "@tanstack/react-query";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useAutosaveRow, useCurrentSchool, useEventOverlay } from "~hooks";
import { EVENTS_TABLE, SCHOOL_YEARS_QUERY_KEYS, getSchoolYears } from "~services";

import {
  ALL_CATEGORIES,
  DEFAULT_EVENT_TAB,
  EVENT_CATEGORY_PARAM,
  EVENT_TAB_PARAM,
  EventTab,
  MILLISECONDS_PER_HOUR,
} from "./EventsPage.constants";
import { filterEventEntries } from "./EventsPage.utils";

const parseTab = (value: string | null): EventTab =>
  Object.values(EventTab).find((tab) => tab === value) ?? DEFAULT_EVENT_TAB;

const parseCategory = (value: string | null): EventCategory | null =>
  Object.values(EventCategory).find((category) => category === value) ?? null;

export const useEventsPage = () => {
  const { entries, isLoading, timezone, now } = useEventOverlay();
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { createRow } = useAutosaveRow();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const tab = parseTab(searchParams.get(EVENT_TAB_PARAM));
  const category = parseCategory(searchParams.get(EVENT_CATEGORY_PARAM));

  const { data: schoolYears = [] } = useQuery({
    queryKey: SCHOOL_YEARS_QUERY_KEYS.list(schoolId),
    queryFn: () => getSchoolYears(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const currentYear = schoolYears.find((year) => year.isCurrent && year.archivedAt === null) ?? null;

  const groups = useMemo(() => {
    const filtered = filterEventEntries({ entries, tab, category, currentYear, timezone });
    return groupEventsByMonth(
      filtered.map((entry) => ({ ...entry, startsAt: entry.event.startsAt })),
      timezone,
    );
  }, [entries, tab, category, currentYear, timezone]);
  const eventCount = groups.reduce((total, group) => total + group.events.length, 0);

  const onTabChangeHandler = useCallback(
    (value: string | number) => {
      const next = new URLSearchParams(searchParams);
      next.set(EVENT_TAB_PARAM, String(value));
      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  const onCategoryChangeHandler = useCallback(
    (event: { target: { value: string | null } }) => {
      const next = new URLSearchParams(searchParams);
      const { value } = event.target;
      if (value === null || value === ALL_CATEGORIES) next.delete(EVENT_CATEGORY_PARAM);
      else next.set(EVENT_CATEGORY_PARAM, value);
      setSearchParams(next);
    },
    [searchParams, setSearchParams],
  );

  // A new event starts as a row in the draft, due at the next full hour; the review screen reports what is missing.
  const onCreateHandler = useCallback(() => {
    const startsAt = new Date(Math.ceil(Date.now() / MILLISECONDS_PER_HOUR) * MILLISECONDS_PER_HOUR);
    const rowId = createRow({
      tableName: EVENTS_TABLE,
      initialValues: {
        title: "",
        startsAt: startsAt.toISOString(),
        isAllDay: false,
        category: EventCategory.School,
        isHidden: false,
      },
    });
    navigate(rowId);
  }, [createRow, navigate]);

  return {
    tab,
    category,
    groups,
    eventCount,
    isLoading,
    timezone,
    now,
    onTabChangeHandler,
    onCategoryChangeHandler,
    onCreateHandler,
  };
};
