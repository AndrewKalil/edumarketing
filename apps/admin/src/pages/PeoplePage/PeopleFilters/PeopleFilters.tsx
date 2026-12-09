import { Select } from "@kalortech/shared-components";
import { Button, Segmented } from "antd";

import { FilterChip } from "~components";

import { PEOPLE_PAGE_COPY } from "../PeoplePage.constants";
import { usePeopleFilters } from "./PeopleFilters.hooks";
import type { PeopleFiltersProps } from "./PeopleFilters.types";

// Staff or Students on the left, then the division; for students, the school year and a quick filter to the ones missing consent.
export const PeopleFilters = (props: PeopleFiltersProps) => {
  const { tab, isStaffTab, yearId, needsConsentCount, needsConsentOnly, divisionId, divisionOptions } = props;
  const {
    tabOptions,
    yearOptions,
    hasDivisions,
    onTabChangeHandler,
    onYearChangeHandler,
    onDivisionChangeHandler,
    onToggleConsentHandler,
  } = usePeopleFilters(props);

  return (
    <div className="flex w-full flex-wrap items-center gap-3">
      <Segmented aria-label={PEOPLE_PAGE_COPY.tabsLabel} options={tabOptions} value={tab} onChange={onTabChangeHandler} />
      {hasDivisions && (
        <FilterChip
          label={PEOPLE_PAGE_COPY.divisionFilterLabel}
          allLabel={PEOPLE_PAGE_COPY.allDivisions}
          options={divisionOptions}
          value={divisionId === "" ? null : divisionId}
          onChange={onDivisionChangeHandler}
        />
      )}
      {!isStaffTab && (
        <>
          <Select<string>
            className="w-40"
            aria-label={PEOPLE_PAGE_COPY.yearLabel}
            value={yearId}
            options={yearOptions}
            onChange={onYearChangeHandler}
          />
          {(needsConsentCount > 0 || needsConsentOnly) && (
            <Button
              size="small"
              type={needsConsentOnly ? "primary" : "default"}
              aria-pressed={needsConsentOnly}
              onClick={onToggleConsentHandler}
            >
              {PEOPLE_PAGE_COPY.needsConsentFilter} ({needsConsentCount})
            </Button>
          )}
        </>
      )}
    </div>
  );
};
