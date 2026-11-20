import { useMemo } from "react";
import dayjs from "dayjs";
import { Calendar, dayjsLocalizer } from "react-big-calendar";
import "react-big-calendar/lib/css/react-big-calendar.css";

import type { EventEntry } from "~hooks";

import { CALENDAR_AGENDA_VIEW, CATEGORY_COLOR_VARS } from "./CalendarView.constants";
import styles from "./CalendarView.module.scss";
import type { CalendarRbcEvent, CalendarViewProps } from "./CalendarView.types";

const localizer = dayjsLocalizer(dayjs);

const toRbcEvent = (entry: EventEntry): CalendarRbcEvent => {
  const { event } = entry;
  const start = new Date(event.startsAt);
  const end = event.endsAt ? new Date(event.endsAt) : start;
  return {
    id: event.id,
    title: event.title || "(untitled)",
    start,
    end,
    allDay: event.isAllDay,
    resource: entry,
  };
};

export const CalendarView = (props: CalendarViewProps) => {
  const { view, date, entries, onViewChange, onNavigate, onSelectSlot, onSelectEvent } = props;

  const events = useMemo(() => entries.map(toRbcEvent), [entries]);

  const onSelectSlotHandler = useMemo(
    () =>
      (slotInfo: { start: Date; end: Date; action: string }) => {
        // Only commit on "click" or "select" (drag-across), not "doubleClick" which we let bubble
        if (slotInfo.action === "doubleClick") return;
        onSelectSlot({ start: slotInfo.start, end: slotInfo.end, isAllDay: view === "month" });
      },
    [onSelectSlot, view],
  );

  const onSelectEventHandler = useMemo(
    () => (event: CalendarRbcEvent) => onSelectEvent(event.resource),
    [onSelectEvent],
  );

  const eventPropGetter = useMemo(
    () => (event: CalendarRbcEvent) => {
      // The agenda is a plain table: no category colours.
      if (view === CALENDAR_AGENDA_VIEW) return {};
      const color = CATEGORY_COLOR_VARS[event.resource.event.category];
      return { style: { backgroundColor: color } };
    },
    [view],
  );

  return (
    <div className={styles.root}>
      <Calendar<CalendarRbcEvent>
        localizer={localizer}
        events={events}
        view={view}
        date={date}
        selectable
        onView={onViewChange}
        onNavigate={onNavigate}
        onSelectSlot={onSelectSlotHandler}
        onSelectEvent={onSelectEventHandler}
        eventPropGetter={eventPropGetter}
        popup
        showAllEvents={false}
      />
    </div>
  );
};
