import { useCallback } from "react";
import { Button } from "antd";
import { Plus, X } from "lucide-react";
import type { CourseLevel } from "@edumarketing/domain";

import { COURSE_LEVELS_TABLE, CourseLevelField } from "~services";

import { CourseCard } from "../CourseCard";
import { COURSE_GRID_COPY, COURSE_GRID_ICON_SIZE } from "../CourseGrid.constants";
import { CourseGridLayout } from "../CourseGrid.types";
import { canAddColumn } from "../CourseGrid.utils";
import { GridInput } from "../GridInput";
import type { CourseGridLayoutProps } from "../CourseGrid.types";

// The phone layout: grade-band headings at the top, then one card per subject.
export const CourseCards = (props: CourseGridLayoutProps) => {
  const { grid, sortableRows, isReadOnly, focusSubjectId, focusLevelId, handlers } = props;
  const { levels } = grid;

  const onRemoveClickHandler = useCallback(
    (level: CourseLevel) => () => handlers.onRequestRemoveColumn(level),
    [handlers],
  );

  return (
    <>
      <div className="flex flex-col gap-2">
        {levels.map((level) => (
          <div key={level.id} className="flex items-center gap-1.5">
            <GridInput
              tableName={COURSE_LEVELS_TABLE}
              rowId={level.id}
              field={CourseLevelField.Heading}
              effectiveValue={level.heading}
              ariaLabel={COURSE_GRID_COPY.headingLabel}
              placeholder={COURSE_GRID_COPY.headingPlaceholder}
              layout={CourseGridLayout.Mobile}
              isReadOnly={isReadOnly}
              isStrong
              shouldFocus={focusLevelId === level.id}
              onFocused={handlers.onFocused}
            />
            {!isReadOnly && (
              <Button
                type="text"
                aria-label={COURSE_GRID_COPY.removeColumnLabel(level.heading || COURSE_GRID_COPY.unnamedColumn)}
                icon={<X size={COURSE_GRID_ICON_SIZE} aria-hidden="true" />}
                onClick={onRemoveClickHandler(level)}
              />
            )}
          </div>
        ))}
        {canAddColumn(levels.length) && !isReadOnly && (
          <Button
            block
            type="dashed"
            icon={<Plus size={COURSE_GRID_ICON_SIZE} aria-hidden="true" />}
            onClick={handlers.onAddColumn}
          >
            {COURSE_GRID_COPY.addColumn}
          </Button>
        )}
      </div>
      {sortableRows.map((row, index) => (
        <CourseCard
          key={row.id}
          row={row}
          index={index}
          total={sortableRows.length}
          levels={levels}
          isReadOnly={isReadOnly}
          shouldFocus={focusSubjectId === row.id}
          handlers={handlers}
        />
      ))}
    </>
  );
};
