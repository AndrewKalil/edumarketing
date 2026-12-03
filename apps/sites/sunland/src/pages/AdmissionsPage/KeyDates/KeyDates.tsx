import cn from "classnames";

import { useDetailText } from "~hooks";
import ui from "~styles/ui.module.scss";

import styles from "./KeyDates.module.scss";
import { getKeyDatesHeading } from "./KeyDates.utils";
import type { KeyDatesProps } from "./KeyDates.types";

export const KeyDates = (props: KeyDatesProps) => {
  const { dates, yearLabel } = props;
  const { toText } = useDetailText();

  return (
    <div className={styles.box}>
      <h2 className={styles.heading}>{getKeyDatesHeading(yearLabel)}</h2>
      <ul className={cn(ui.rows, styles.list)}>
        {dates.map((date) => (
          <li className={styles.row} key={date.id}>
            <span>{toText(date.label)}</span>
            <b>{toText(date.dateText)}</b>
          </li>
        ))}
      </ul>
    </div>
  );
};
