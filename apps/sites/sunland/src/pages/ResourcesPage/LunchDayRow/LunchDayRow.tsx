import { WEEKDAY_NAMES_LONG } from "@edumarketing/domain";
import cn from "classnames";

import { LUNCH_COPY } from "~constants/copy/resources";
import ui from "~styles/ui.module.scss";

import { LunchItemText } from "../LunchItemText";
import styles from "./LunchDayRow.module.scss";
import type { LunchDayRowProps } from "./LunchDayRow.types";

export const LunchDayRow = (props: LunchDayRowProps) => {
  const { day, isToday } = props;
  const { weekday, isNoLunch, note, items } = day;

  return (
    <li className={cn(styles.row, isToday && styles.today)}>
      <b>
        {WEEKDAY_NAMES_LONG[weekday]}
        {isToday && <span className={styles.badge}>{LUNCH_COPY.today}</span>}
      </b>
      <span>
        {isNoLunch && <b>{LUNCH_COPY.noLunch}</b>}
        {!isNoLunch && items.length === 0 && <span className={ui.muted}>{LUNCH_COPY.toBeConfirmed}</span>}
        {!isNoLunch && items.map((item) => <LunchItemText item={item} key={item.id} />)}
        {note && <span className={ui.muted}>{isNoLunch ? `, ${note}` : ` (${note})`}</span>}
      </span>
    </li>
  );
};
