import { useCallback, useMemo } from "react";
import { DatePicker, Select } from "@kalortech/shared-components";
import { Button } from "antd";

import { SECTION_LABELS } from "~services";

import { ACTIVITY_PAGE_COPY, ACTIVITY_PARAMS, ALL_FILTER_VALUE } from "../ActivityPage.constants";
import type { ActivityFilterChangeEvent, ActivityFiltersProps } from "./ActivityFilters.types";

// Section, person and date range. Each change is written to the URL.
export const ActivityFilters = (props: ActivityFiltersProps) => {
  const { filters, people, isFiltered, onParamChange, onClear } = props;
  const { section, userId, fromDate, toDate } = filters;

  const sectionOptions = useMemo(
    () => [
      { value: ALL_FILTER_VALUE, label: ACTIVITY_PAGE_COPY.allSections },
      ...Object.entries(SECTION_LABELS).map(([value, label]) => ({ value, label })),
    ],
    [],
  );
  const personOptions = useMemo(
    () => [
      { value: ALL_FILTER_VALUE, label: ACTIVITY_PAGE_COPY.everyone },
      ...people.map((person) => ({ value: person.userId, label: person.name })),
    ],
    [people],
  );

  const onSectionChangeHandler = useCallback(
    (event: ActivityFilterChangeEvent<string>) => {
      const { value } = event.target;
      onParamChange({ key: ACTIVITY_PARAMS.section, value: value === ALL_FILTER_VALUE ? null : value });
    },
    [onParamChange],
  );
  const onPersonChangeHandler = useCallback(
    (event: ActivityFilterChangeEvent<string>) => {
      const { value } = event.target;
      onParamChange({ key: ACTIVITY_PARAMS.person, value: value === ALL_FILTER_VALUE ? null : value });
    },
    [onParamChange],
  );
  const onFromChangeHandler = useCallback(
    (event: ActivityFilterChangeEvent<string | null>) => onParamChange({ key: ACTIVITY_PARAMS.from, value: event.target.value }),
    [onParamChange],
  );
  const onToChangeHandler = useCallback(
    (event: ActivityFilterChangeEvent<string | null>) => onParamChange({ key: ACTIVITY_PARAMS.to, value: event.target.value }),
    [onParamChange],
  );

  return (
    <div className="flex w-full flex-wrap items-center gap-3">
      <div className="w-44">
      <Select<string>
        name={ACTIVITY_PARAMS.section}
        aria-label={ACTIVITY_PAGE_COPY.sectionLabel}
        value={section ?? ALL_FILTER_VALUE}
        options={sectionOptions}
        onChange={onSectionChangeHandler}
      />
      </div>
      <div className="w-44">
      <Select<string>
        name={ACTIVITY_PARAMS.person}
        aria-label={ACTIVITY_PAGE_COPY.personLabel}
        value={userId ?? ALL_FILTER_VALUE}
        options={personOptions}
        onChange={onPersonChangeHandler}
      />
      </div>
      <DatePicker
        name={ACTIVITY_PARAMS.from}
        aria-label={ACTIVITY_PAGE_COPY.fromLabel}
        placeholder={ACTIVITY_PAGE_COPY.fromLabel}
        value={fromDate}
        onChange={onFromChangeHandler}
      />
      <DatePicker
        name={ACTIVITY_PARAMS.to}
        aria-label={ACTIVITY_PAGE_COPY.toLabel}
        placeholder={ACTIVITY_PAGE_COPY.toLabel}
        value={toDate}
        onChange={onToChangeHandler}
      />
      {isFiltered && (
        <Button type="text" onClick={onClear}>
          {ACTIVITY_PAGE_COPY.clearFilters}
        </Button>
      )}
    </div>
  );
};
