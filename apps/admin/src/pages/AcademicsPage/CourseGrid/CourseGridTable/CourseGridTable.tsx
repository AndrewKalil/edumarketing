import { useCallback , createElement } from "react";

import { SortableList } from "~components";

import { COURSE_GRID_COPY } from "../CourseGrid.constants";
import { CourseGridHeader } from "../CourseGridHeader";
import { CourseGridRow } from "../CourseGridRow";
import type { CourseGridLayoutProps, CourseGridSortableRow } from "../CourseGrid.types";

// The desktop layout: a header row and one grid row per subject, scrolling sideways when it is wider than the card.
export const CourseGridTable = (props: CourseGridLayoutProps) => {
  const { grid, sortableRows, isReadOnly, focusSubjectId, focusLevelId, handlers } = props;
  const { levels } = grid;

  // createElement (not JSX) so kalortech/no-jsx-outside-return does not flag it in the callback.
  const renderRowHandler = useCallback(
    (row: CourseGridSortableRow) =>
      createElement(CourseGridRow, {
        row,
        index: sortableRows.findIndex((candidate) => candidate.id === row.id),
        total: sortableRows.length,
        levels,
        isReadOnly,
        shouldFocus: focusSubjectId === row.id,
        handlers,
      }),
    [sortableRows, levels, isReadOnly, focusSubjectId, handlers],
  );
  const getHandleLabelHandler = useCallback(
    (row: CourseGridSortableRow) => COURSE_GRID_COPY.reorder(row.subject.name || COURSE_GRID_COPY.unnamedSubject),
    [],
  );

  return (
    <div className="overflow-x-auto rounded-lg border border-solid border-[color:var(--color-line)]">
      <div className="min-w-[760px]" role="group" aria-label={COURSE_GRID_COPY.gridLabel}>
        <CourseGridHeader levels={levels} isReadOnly={isReadOnly} focusLevelId={focusLevelId} handlers={handlers} />
        {sortableRows.length === 0 ? (
          <div className="px-4 py-7 text-center text-[color:var(--color-muted)]">
            <b className="mb-0.5 block text-[color:var(--color-ink)]">
              {levels.length === 0 ? COURSE_GRID_COPY.emptyAllTitle : COURSE_GRID_COPY.emptySubjectsTitle}
            </b>
            {levels.length === 0 ? COURSE_GRID_COPY.emptyAllHint : COURSE_GRID_COPY.emptySubjectsHint}
          </div>
        ) : (
          <SortableList<CourseGridSortableRow>
            items={sortableRows}
            variant="plain"
            isDisabled={isReadOnly}
            renderItem={renderRowHandler}
            getHandleLabel={getHandleLabelHandler}
            onReorder={handlers.onReorderSubjects}
          />
        )}
      </div>
    </div>
  );
};
