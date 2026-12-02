import cn from "classnames";

import { Markdown } from "~components";
import { useIsHydrated, useNow } from "~hooks";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { LunchDayRow } from "../LunchDayRow";
import styles from "./LunchMenu.module.scss";
import { getLunchHeading, getTodayWeekday } from "./LunchMenu.utils";
import type { LunchMenuProps } from "./LunchMenu.types";

export const LunchMenu = (props: LunchMenuProps) => {
  const { lunchWeek } = props;
  const { label, week, days } = lunchWeek;
  const { timezone } = useSchool();
  const now = useNow();
  const isHydrated = useIsHydrated();
  // The built page does not know what day it will be read.
  const today = isHydrated ? getTodayWeekday(label, { now, timezone }) : null;

  return (
    <div>
      <h3 className={styles.heading}>{getLunchHeading(lunchWeek, timezone)}</h3>
      {week.notesMd && <Markdown className={styles.notes} text={week.notesMd} />}
      <ul className={cn(ui.rows, ui.rowsTwo, styles.days)}>
        {days.map((day) => (
          <LunchDayRow day={day} isToday={day.weekday === today} key={day.id} />
        ))}
      </ul>
    </div>
  );
};
