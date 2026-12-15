import cn from "classnames";

import { CALENDAR_YEAR_COPY } from "~constants/copy/calendar";

import { WEEKDAYS } from "../CalendarYearPage.constants";
import { EntryLabel } from "../EntryLabel";
import styles from "./MonthTable.module.scss";
import type { MonthTableProps } from "./MonthTable.types";

export const MonthTable = (props: MonthTableProps) => {
  const { month } = props;
  const { label, weeks, notes, isCurrent } = month;

  return (
    <section className={styles.table}>
      <h2 className={cn(styles.heading, isCurrent && styles.current)}>{label}</h2>
      <table className={styles.grid}>
        <thead>
          <tr>
            {WEEKDAYS.map((weekday) => (
              <th abbr={weekday.long} key={weekday.short} scope="col">
                {weekday.short}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => (
            <tr key={week.find((day) => day.date)?.date ?? week[0].weekdayLabel}>
              {week.map((day, index) => (
                <td
                  className={cn(day.date === null && styles.outside, day.isHoliday && styles.holiday, day.isToday && styles.today)}
                  key={day.date ?? `blank-${index}`}
                >
                  {day.date && (
                    <div className={styles.cell} title={day.entries.map((entry) => entry.text).join("\n")}>
                      <span className={cn(styles.number, day.isPast && styles.past)}>
                        {day.dayNumber}
                        {day.isToday && <span className={styles.todayLabel}>{CALENDAR_YEAR_COPY.today}</span>}
                      </span>
                      {day.entries.map((entry) => (
                        <EntryLabel entry={entry} isPast={day.isPast} isSingleLine key={entry.uid} />
                      ))}
                    </div>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {notes.map((note) => (
        <p className={styles.note} key={note}>
          {note}
        </p>
      ))}
    </section>
  );
};
