import { useCallback, useMemo } from "react";

import { PEOPLE_PAGE_COPY, PeopleTab } from "../PeoplePage.constants";
import type { PeopleFiltersProps } from "./PeopleFilters.types";

// The shared Select hands its handlers an event; the page works with plain values.
export const usePeopleFilters = (props: PeopleFiltersProps) => {
  const {
    staffCount,
    studentCount,
    schoolYears,
    needsConsentOnly,
    divisionOptions,
    onTabChange,
    onYearChange,
    onNeedsConsentChange,
    onDivisionChange,
  } = props;

  const tabOptions = useMemo(
    () => [
      { value: PeopleTab.Staff, label: `${PEOPLE_PAGE_COPY.staffTab} (${staffCount})` },
      { value: PeopleTab.Students, label: `${PEOPLE_PAGE_COPY.studentsTab} (${studentCount})` },
    ],
    [staffCount, studentCount],
  );
  const yearOptions = useMemo(
    () => schoolYears.filter((year) => year.archivedAt === null).map((year) => ({ value: year.id, label: year.label })),
    [schoolYears],
  );

  const onTabChangeHandler = useCallback(
    (value: string | number) => onTabChange(value === PeopleTab.Students ? PeopleTab.Students : PeopleTab.Staff),
    [onTabChange],
  );
  const onYearChangeHandler = useCallback(
    (event: { target: { value: string } }) => onYearChange(event.target.value),
    [onYearChange],
  );
  const onDivisionChangeHandler = useCallback(
    (value: string | null) => onDivisionChange(value ?? ""),
    [onDivisionChange],
  );
  const onToggleConsentHandler = useCallback(
    () => onNeedsConsentChange(!needsConsentOnly),
    [onNeedsConsentChange, needsConsentOnly],
  );

  return {
    tabOptions,
    yearOptions,
    hasDivisions: divisionOptions.length > 0,
    onTabChangeHandler,
    onYearChangeHandler,
    onDivisionChangeHandler,
    onToggleConsentHandler,
  };
};
