import { useCallback, useMemo } from "react";
import { Button, Tooltip } from "antd";
import { Trash2 } from "lucide-react";

import { RepeaterCard } from "~components";
import { TIMETABLE_SCHEDULES_TABLE, TIMETABLE_SLOTS_TABLE, TimetableScheduleField } from "~services";

import { TIMETABLE_COLUMNS, TIMETABLE_COPY_TEXT, getTimetableCopy } from "../AcademicsPage.constants";
import { getNewSlotValues, getSlotName, getSlotValues } from "../AcademicsPage.utils";
import { CourseGridLayout } from "../CourseGrid/CourseGrid.types";
import { GridInput } from "../CourseGrid/GridInput";
import type { TimetableCardProps } from "./TimetableCard.types";

// One schedule of the school day (for example elementary): an editable name and its ordered times.
export const TimetableCard = (props: TimetableCardProps) => {
  const { schedule, rows, newRowIds, isReadOnly, shouldFocus, onFocused, onRemoveSchedule } = props;

  const copy = useMemo(() => getTimetableCopy(schedule.heading), [schedule.heading]);
  const getInitialValuesHandler = useCallback(
    (sortOrder: number) => getNewSlotValues(schedule.id, sortOrder),
    [schedule.id],
  );
  const onRemoveHandler = useCallback(() => onRemoveSchedule(schedule), [onRemoveSchedule, schedule]);
  const removeLabel = TIMETABLE_COPY_TEXT.removeSchedule(schedule.heading || TIMETABLE_COPY_TEXT.unnamedSchedule);

  return (
    <RepeaterCard
      title={
        <GridInput
          tableName={TIMETABLE_SCHEDULES_TABLE}
          rowId={schedule.id}
          field={TimetableScheduleField.Heading}
          effectiveValue={schedule.heading}
          ariaLabel={TIMETABLE_COPY_TEXT.scheduleHeadingLabel}
          placeholder={TIMETABLE_COPY_TEXT.scheduleHeadingPlaceholder}
          layout={CourseGridLayout.Desktop}
          isReadOnly={isReadOnly}
          isStrong
          shouldFocus={shouldFocus}
          onFocused={onFocused}
        />
      }
      extraAction={
        <Tooltip title={removeLabel}>
          <Button
            type="text"
            aria-label={removeLabel}
            icon={<Trash2 size={TIMETABLE_COPY_TEXT.iconSize} aria-hidden="true" />}
            onClick={onRemoveHandler}
          />
        </Tooltip>
      }
      tableName={TIMETABLE_SLOTS_TABLE}
      rows={rows}
      newRowIds={newRowIds}
      columns={TIMETABLE_COLUMNS}
      copy={copy}
      getRowName={getSlotName}
      getInitialValues={getInitialValuesHandler}
      getRowValues={getSlotValues}
    />
  );
};
