import { ACADEMICS_MAX_SCHEDULES } from "@edumarketing/domain";
import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";
import { Link } from "react-router-dom";

import { SchoolRoutePath } from "~constants";
import { useCurrentSchool } from "~hooks";

import { ACADEMICS_PAGE_COPY, TIMETABLE_COPY_TEXT } from "../AcademicsPage.constants";
import { TimetableCard } from "../TimetableCard";
import { RemoveScheduleDialog } from "./RemoveScheduleDialog";
import { useTimetableSchedules } from "./TimetableSchedules.hooks";
import type { TimetableSchedulesProps } from "./TimetableSchedules.types";

// The School day section: one card per schedule, two per row from desktop width, stacked on tablet and phone.
export const TimetableSchedules = (props: TimetableSchedulesProps) => {
  const { schedules, slots, newSlotIds } = props;
  const { getSchoolPath } = useCurrentSchool();
  const {
    isReadOnly,
    focusScheduleId,
    scheduleToRemove,
    removeSlotCount,
    onAddScheduleHandler,
    onFocusedHandler,
    onRequestRemoveScheduleHandler,
    onCancelRemoveHandler,
    onConfirmRemoveHandler,
  } = useTimetableSchedules(props);

  return (
    <section className="flex flex-col gap-4" aria-labelledby="school-day-title">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id="school-day-title" className="m-0 text-sm font-semibold text-[color:var(--color-primary)]">
            {TIMETABLE_COPY_TEXT.title}
          </h2>
          <p className="m-0 mt-0.5 text-xs text-[color:var(--color-muted)]">{TIMETABLE_COPY_TEXT.description}</p>
        </div>
        {!isReadOnly && schedules.length < ACADEMICS_MAX_SCHEDULES && (
          <Tooltip title={TIMETABLE_COPY_TEXT.addSchedule}>
            <Button
              type="text"
              aria-label={TIMETABLE_COPY_TEXT.addSchedule}
              icon={<Plus size={TIMETABLE_COPY_TEXT.iconSize + 4} aria-hidden="true" />}
              onClick={onAddScheduleHandler}
            />
          </Tooltip>
        )}
      </div>
      {schedules.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[color:var(--color-line)] px-4 py-7 text-center text-[color:var(--color-muted)]">
          <b className="mb-0.5 block text-[color:var(--color-ink)]">{TIMETABLE_COPY_TEXT.emptyTitle}</b>
          {TIMETABLE_COPY_TEXT.emptyHint}
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-2">
          {schedules.map((schedule) => (
            <TimetableCard
              key={schedule.id}
              schedule={schedule}
              rows={slots.filter((slot) => slot.scheduleId === schedule.id)}
              newRowIds={newSlotIds}
              isReadOnly={isReadOnly}
              shouldFocus={focusScheduleId === schedule.id}
              onFocused={onFocusedHandler}
              onRemoveSchedule={onRequestRemoveScheduleHandler}
            />
          ))}
        </div>
      )}
      <p className="m-0 text-sm text-[color:var(--color-muted)]">
        {TIMETABLE_COPY_TEXT.footer}{" "}
        <Link
          to={getSchoolPath(SchoolRoutePath.PageText)}
          aria-label={ACADEMICS_PAGE_COPY.stripPageTextLinkLabel}
          className="font-medium text-[color:var(--color-primary)] underline underline-offset-4"
        >
          {ACADEMICS_PAGE_COPY.stripPageTextLink}
        </Link>
        .
      </p>
      <RemoveScheduleDialog
        schedule={scheduleToRemove}
        slotCount={removeSlotCount}
        onCancel={onCancelRemoveHandler}
        onConfirm={onConfirmRemoveHandler}
      />
    </section>
  );
};
