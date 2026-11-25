import { Button } from "antd";

import { PEOPLE_EMPTY_COPY } from "../PeoplePage.constants";
import type { PeopleEmptyStateProps } from "./PeopleEmptyState.types";

// Nothing here yet: says what the website does about it and offers the first step.
export const PeopleEmptyState = (props: PeopleEmptyStateProps) => {
  const { isStaffTab, yearLabel, onAdd } = props;

  return (
    <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg border border-dashed border-[color:var(--color-line)] bg-[color:var(--color-white)] px-6 py-7">
      <div className="flex min-w-0 flex-col gap-1">
        <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">
          {isStaffTab ? PEOPLE_EMPTY_COPY.staffTitle : PEOPLE_EMPTY_COPY.studentsTitle(yearLabel)}
        </h2>
        <p className="m-0 max-w-[54ch] text-sm text-[color:var(--color-muted)]">
          {isStaffTab ? PEOPLE_EMPTY_COPY.staffHint : PEOPLE_EMPTY_COPY.studentsHint}
        </p>
      </div>
      <Button type="primary" onClick={onAdd}>
        {isStaffTab ? PEOPLE_EMPTY_COPY.addFirstStaff : PEOPLE_EMPTY_COPY.addFirstStudent}
      </Button>
    </div>
  );
};
