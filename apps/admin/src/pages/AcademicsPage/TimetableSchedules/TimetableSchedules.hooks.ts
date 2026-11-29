import { createElement, useCallback, useState } from "react";
import { message } from "antd";
import type { TimetableSchedule } from "@edumarketing/domain";

import { UndoToast } from "~components";
import { useAutosaveRow, useIsReadOnly } from "~hooks";
import { TIMETABLE_SCHEDULES_TABLE, TIMETABLE_SLOTS_TABLE } from "~services";

import { TIMETABLE_COPY_TEXT } from "../AcademicsPage.constants";
import type { TimetableSchedulesProps } from "./TimetableSchedules.types";

const getNextSortOrder = (items: { sortOrder: number }[]): number =>
  items.length === 0 ? 0 : Math.max(...items.map((item) => item.sortOrder)) + 1;

// Adding and removing whole schedules. A schedule made in this draft is deleted with its times; a live one is archived.
export const useTimetableSchedules = (props: TimetableSchedulesProps) => {
  const { schedules, slots, newScheduleIds } = props;
  const isReadOnly = useIsReadOnly();
  const { createRow, archiveRow, restoreRow, deleteRow } = useAutosaveRow();
  const [focusScheduleId, setFocusScheduleId] = useState<string | null>(null);
  const [scheduleToRemove, setScheduleToRemove] = useState<TimetableSchedule | null>(null);

  const slotCountOf = useCallback(
    (scheduleId: string) => slots.filter((slot) => slot.scheduleId === scheduleId).length,
    [slots],
  );

  const showUndo = useCallback((onUndo: () => void) => {
    const onUndoClickHandler = () => {
      message.destroy(TIMETABLE_COPY_TEXT.toastKey);
      onUndo();
    };
    message.open({
      key: TIMETABLE_COPY_TEXT.toastKey,
      duration: TIMETABLE_COPY_TEXT.toastSeconds,
      content: createElement(UndoToast, { message: TIMETABLE_COPY_TEXT.scheduleRemoved, onUndo: onUndoClickHandler }),
    });
  }, []);

  const onAddScheduleHandler = useCallback(() => {
    const rowId = createRow({
      tableName: TIMETABLE_SCHEDULES_TABLE,
      initialValues: { heading: "", sortOrder: getNextSortOrder(schedules) },
    });
    setFocusScheduleId(rowId);
  }, [createRow, schedules]);

  const onFocusedHandler = useCallback(() => setFocusScheduleId(null), []);

  const removeSchedule = useCallback(
    (schedule: TimetableSchedule) => {
      const target = { tableName: TIMETABLE_SCHEDULES_TABLE, rowId: schedule.id };
      if (!newScheduleIds.has(schedule.id)) {
        archiveRow(target);
        showUndo(() => restoreRow(target));
        return;
      }
      const scheduleSlots = slots.filter((slot) => slot.scheduleId === schedule.id);
      scheduleSlots.forEach((slot) => deleteRow({ tableName: TIMETABLE_SLOTS_TABLE, rowId: slot.id }));
      deleteRow(target);
      const onUndo = () => {
        const scheduleId = createRow({
          tableName: TIMETABLE_SCHEDULES_TABLE,
          initialValues: { heading: schedule.heading, sortOrder: schedule.sortOrder },
        });
        scheduleSlots.forEach((slot) =>
          createRow({
            tableName: TIMETABLE_SLOTS_TABLE,
            initialValues: {
              scheduleId,
              timeText: slot.timeText,
              activity: slot.activity,
              sortOrder: slot.sortOrder,
            },
          }),
        );
      };
      showUndo(onUndo);
    },
    [newScheduleIds, slots, archiveRow, restoreRow, deleteRow, createRow, showUndo],
  );

  // An empty schedule goes straight away; one holding times asks first and says how many.
  const onRequestRemoveScheduleHandler = useCallback(
    (schedule: TimetableSchedule) => {
      if (slotCountOf(schedule.id) === 0) removeSchedule(schedule);
      else setScheduleToRemove(schedule);
    },
    [slotCountOf, removeSchedule],
  );

  const onCancelRemoveHandler = useCallback(() => setScheduleToRemove(null), []);

  const onConfirmRemoveHandler = useCallback(() => {
    if (scheduleToRemove) removeSchedule(scheduleToRemove);
    setScheduleToRemove(null);
  }, [scheduleToRemove, removeSchedule]);

  return {
    isReadOnly,
    focusScheduleId,
    scheduleToRemove,
    removeSlotCount: scheduleToRemove ? slotCountOf(scheduleToRemove.id) : 0,
    onAddScheduleHandler,
    onFocusedHandler,
    onRequestRemoveScheduleHandler,
    onCancelRemoveHandler,
    onConfirmRemoveHandler,
  };
};
