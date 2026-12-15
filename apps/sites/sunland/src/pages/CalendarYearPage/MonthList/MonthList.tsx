import cn from "classnames";

import { CALENDAR_YEAR_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";

import { EntryLabel } from "../EntryLabel";
import styles from "./MonthList.module.scss";
import type { MonthListProps } from "./MonthList.types";

// The phone version of a month: only the days that have something on them.
export const MonthList = (props: MonthListProps) => {
  const { month } = props;
  const { label, weeks, notes, isCurrent } = month;
  const days = weeks.flat().filter((day) => day.entries.length > 0);

  return (
    <section className={styles.list}>
      <h2 className={cn(styles.heading, isCurrent && styles.current)}>{label}</h2>
      {days.length === 0 && <p className={ui.muted}>{CALENDAR_YEAR_COPY.emptyMonth}</p>}
      <ul className={styles.days}>
        {days.map((day) => (
          <li className={cn(styles.day, day.isHoliday && styles.holiday, day.isToday && styles.today)} key={day.date}>
            <span className={cn(styles.date, day.isPast && styles.past)}>
              {day.weekdayLabel} {day.dayNumber}
              {day.isToday && <span className={styles.todayLabel}>{CALENDAR_YEAR_COPY.today}</span>}
            </span>
            <div className={styles.entries}>
              {day.entries.map((entry) => (
                <EntryLabel entry={entry} isPast={day.isPast} key={entry.uid} />
              ))}
            </div>
          </li>
        ))}
      </ul>
      {notes.map((note) => (
        <p className={styles.note} key={note}>
          {note}
        </p>
      ))}
    </section>
  );
};
