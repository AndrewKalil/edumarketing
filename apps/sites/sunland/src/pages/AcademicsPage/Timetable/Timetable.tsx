import cn from "classnames";

import { useDetailText } from "~hooks";
import ui from "~styles/ui.module.scss";

import styles from "./Timetable.module.scss";
import type { TimetableProps } from "./Timetable.types";

export const Timetable = (props: TimetableProps) => {
  const { timetable } = props;
  const { toText } = useDetailText();

  return (
    <div>
      <h3 className={styles.heading}>{timetable.heading}</h3>
      <ul className={cn(ui.rows, styles.slots)}>
        {timetable.slots.map((slot) => (
          <li className={styles.slot} key={slot.id}>
            <b>{toText(slot.timeText)}</b>
            <span>{toText(slot.activity)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
