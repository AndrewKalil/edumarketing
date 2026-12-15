import cn from "classnames";

import { CALENDAR_YEAR_COPY } from "~constants/copy/calendar";
import ui from "~styles/ui.module.scss";

import { MONTH_ANCHOR_PREFIX } from "../CalendarYearPage.constants";
import styles from "./JumpBar.module.scss";
import type { JumpBarProps } from "./JumpBar.types";

export const JumpBar = (props: JumpBarProps) => {
  const { months } = props;

  return (
    <nav aria-label={CALENDAR_YEAR_COPY.jumpLabel} className={styles.bar}>
      <div className={cn(ui.wrap, styles.inner)}>
        <ul className={styles.links}>
          {months.map((month) => (
            <li key={month.key}>
              <a className={cn(styles.link, month.isCurrent && styles.current)} href={`#${MONTH_ANCHOR_PREFIX}${month.key}`}>
                {month.shortLabel}
              </a>
            </li>
          ))}
        </ul>
        <ul className={styles.legend}>
          <li>
            <span className={cn(styles.swatch, styles.holidaySwatch)} />
            {CALENDAR_YEAR_COPY.legendHoliday}
          </li>
          <li>
            <span className={cn(styles.swatch, styles.termSwatch)} />
            {CALENDAR_YEAR_COPY.legendTerm}
          </li>
        </ul>
      </div>
    </nav>
  );
};
