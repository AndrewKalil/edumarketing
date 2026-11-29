import { useCallback } from "react";
import { Button } from "antd";
import cn from "classnames";
import { Plus, X } from "lucide-react";
import type { CourseLevel } from "@edumarketing/domain";

import { COURSE_LEVELS_TABLE, CourseLevelField } from "~services";

import {
  COURSE_GRID_COPY,
  COURSE_GRID_HANDLE_OFFSET_CLASS,
  COURSE_GRID_ICON_SIZE,
} from "../CourseGrid.constants";
import { CourseGridLayout } from "../CourseGrid.types";
import { canAddColumn, getGridTemplate } from "../CourseGrid.utils";
import { GridInput } from "../GridInput";
import type { CourseGridHeaderProps } from "../CourseGrid.types";

// The desktop grid's header row: editable grade-band headings, remove for each, and the add-column button.
export const CourseGridHeader = (props: CourseGridHeaderProps) => {
  const { levels, isReadOnly, focusLevelId, handlers } = props;
  const { onAddColumn, onRequestRemoveColumn, onFocused } = handlers;
  const hasAddColumn = canAddColumn(levels.length) && !isReadOnly;

  const onRemoveClickHandler = useCallback(
    (level: CourseLevel) => () => onRequestRemoveColumn(level),
    [onRequestRemoveColumn],
  );

  return (
    <div
      className={cn(
        "grid items-center border-b-2 border-solid border-[color:var(--color-line)] bg-[color:var(--color-tint-2)] py-2",
        !isReadOnly && COURSE_GRID_HANDLE_OFFSET_CLASS,
      )}
      style={{ gridTemplateColumns: getGridTemplate({ levelCount: levels.length, hasAddColumn }) }}
    >
      <div className="px-2.5 font-semibold text-[color:var(--color-muted)]">{COURSE_GRID_COPY.subjectColumn}</div>
      {levels.map((level) => (
        <div key={level.id} className="flex items-center gap-0.5 px-1.5">
          <GridInput
            tableName={COURSE_LEVELS_TABLE}
            rowId={level.id}
            field={CourseLevelField.Heading}
            effectiveValue={level.heading}
            ariaLabel={COURSE_GRID_COPY.headingLabel}
            placeholder={COURSE_GRID_COPY.headingPlaceholder}
            layout={CourseGridLayout.Desktop}
            isReadOnly={isReadOnly}
            isStrong
            shouldFocus={focusLevelId === level.id}
            onFocused={onFocused}
          />
          {!isReadOnly && (
            <Button
              type="text"
              size="small"
              aria-label={COURSE_GRID_COPY.removeColumnLabel(level.heading || COURSE_GRID_COPY.unnamedColumn)}
              icon={<X size={COURSE_GRID_ICON_SIZE} aria-hidden="true" />}
              onClick={onRemoveClickHandler(level)}
            />
          )}
        </div>
      ))}
      {hasAddColumn && (
        <div className="px-1">
          <Button block type="dashed" icon={<Plus size={COURSE_GRID_ICON_SIZE} aria-hidden="true" />} onClick={onAddColumn}>
            {COURSE_GRID_COPY.addColumn}
          </Button>
        </div>
      )}
      <div />
    </div>
  );
};
