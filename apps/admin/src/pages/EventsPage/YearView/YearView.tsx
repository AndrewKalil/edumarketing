import { useMemo } from "react";
import { MONTH_NAMES_LONG } from "@edumarketing/domain";
import cn from "classnames";

import type { EventEntry } from "~hooks";

import styles from "./YearView.module.scss";
import type { YearViewProps } from "./YearView.types";

// A flat Set of "YYYY-MM-DD" strings for fast day lookup.
const buildEventDaySet = (entries: EventEntry[], timezone: string): Set<string> => {
  const set = new Set<string>();
  for (const { event } of entries) {
    if (event.archivedAt !== null) continue;
    try {
      const d = new Date(event.startsAt).toLocaleDateString("en-CA", { timeZone: timezone });
      set.add(d);
    } catch {
      // bad timezone — skip
    }
  }
  return set;
};

// Returns 1-indexed weekday offset for the first day of the month (0 = Sunday).
const firstDayOffset = (year: number, month: number): number => new Date(year, month - 1, 1).getDay();

const daysInMonth = (year: number, month: number): number =>
  new Date(year, month, 0).getDate();


export const YearView = (props: YearViewProps) => {
  const { year, entries, timezone, onMonthSelect } = props;
  const todayStr = new Date().toLocaleDateString("en-CA", { timeZone: timezone });
  const eventDays = useMemo(() => buildEventDaySet(entries, timezone), [entries, timezone]);

  return (
    <div className={styles.root}>
      {MONTH_NAMES_LONG.map((name, index) => {
        const month = index + 1;
        const offset = firstDayOffset(year, month);
        const days = daysInMonth(year, month);

        const onClickHandler = () => onMonthSelect(year, month);

        return (
          <button
            key={name}
            type="button"
            className={styles.month}
            onClick={onClickHandler}
            aria-label={`View ${name} ${year}`}
          >
            <div className={styles.monthLabel}>{name}</div>
            <div className={styles.dayGrid}>
              {/* Filler cells for first-day offset */}
              {Array.from({ length: offset }, (_, i) => (
                <span key={`f${i}`} className={cn(styles.dayCell, styles["dayCell--filler"])} />
              ))}
              {Array.from({ length: days }, (_, i) => {
                const day = i + 1;
                const isoDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
                const isToday = isoDate === todayStr;
                const hasEvents = eventDays.has(isoDate);
                return (
                  <span
                    key={day}
                    className={cn(styles.dayCell, {
                      [styles["dayCell--hasEvents"]]: hasEvents && !isToday,
                      [styles["dayCell--today"]]: isToday,
                    })}
                  >
                    {day}
                  </span>
                );
              })}
            </div>
          </button>
        );
      })}
    </div>
  );
};
