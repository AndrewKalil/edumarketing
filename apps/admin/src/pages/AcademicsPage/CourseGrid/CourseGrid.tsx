import { ACADEMICS_LONG_LIST, ACADEMICS_WIDE_WARNING_ABOVE } from "@edumarketing/domain";
import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { CardSection } from "~components";

import { CourseCards } from "./CourseCards";
import { COURSE_GRID_COPY, COURSE_GRID_ICON_SIZE } from "./CourseGrid.constants";
import { useCourseGrid } from "./CourseGrid.hooks";
import { CourseGridTable } from "./CourseGridTable";
import { RemoveColumnDialog } from "./RemoveColumnDialog";
import type { CourseGridProps } from "./CourseGrid.types";

// The Courses card: subjects down the side and up to five grade bands across, laid out like the public table.
export const CourseGrid = (props: CourseGridProps) => {
  const {
    grid,
    sortableRows,
    isReadOnly,
    focusSubjectId,
    focusLevelId,
    announcement,
    levelToRemove,
    filledCount,
    handlers,
    onAddSubjectHandler,
    onCancelRemoveColumnHandler,
    onConfirmRemoveColumnHandler,
  } = useCourseGrid(props);

  return (
    <CardSection
      title={COURSE_GRID_COPY.title}
      description={COURSE_GRID_COPY.description}
      action={
        isReadOnly ? null : (
          <Tooltip title={COURSE_GRID_COPY.addSubject}>
            <Button
              type="text"
              aria-label={COURSE_GRID_COPY.addSubject}
              icon={<Plus size={COURSE_GRID_ICON_SIZE + 4} aria-hidden="true" />}
              onClick={onAddSubjectHandler}
            />
          </Tooltip>
        )
      }
    >
      <div className="max-[760px]:hidden">
        <CourseGridTable
          grid={grid}
          sortableRows={sortableRows}
          isReadOnly={isReadOnly}
          focusSubjectId={focusSubjectId}
          focusLevelId={focusLevelId}
          handlers={handlers}
        />
      </div>
      <div className="hidden flex-col gap-3.5 max-[760px]:flex">
        <CourseCards
          grid={grid}
          sortableRows={sortableRows}
          isReadOnly={isReadOnly}
          focusSubjectId={focusSubjectId}
          focusLevelId={focusLevelId}
          handlers={handlers}
        />
      </div>
      {grid.levels.length > ACADEMICS_WIDE_WARNING_ABOVE && (
        <p className="m-0 text-xs text-[color:var(--color-warning)]">{COURSE_GRID_COPY.wideWarning}</p>
      )}
      {sortableRows.length > ACADEMICS_LONG_LIST && (
        <p className="m-0 text-xs text-[color:var(--color-warning)]">{COURSE_GRID_COPY.longWarning}</p>
      )}
      <RemoveColumnDialog
        level={levelToRemove}
        filledCount={filledCount}
        onCancel={onCancelRemoveColumnHandler}
        onConfirm={onConfirmRemoveColumnHandler}
      />
      <div className="sr-only" aria-live="polite">
        {announcement}
      </div>
    </CardSection>
  );
};
