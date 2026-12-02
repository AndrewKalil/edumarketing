import cn from "classnames";

import styles from "./EmptyNote.module.scss";
import type { EmptyNoteProps } from "./EmptyNote.types";

// What a section the menu links to shows while it has nothing to list.
export const EmptyNote = (props: EmptyNoteProps) => {
  const { title, text, isOnTint, children } = props;

  return (
    <div className={cn(styles.note, isOnTint ? styles.onTint : styles.onPlain)}>
      <p className={styles.title}>{title}</p>
      <p className={styles.text}>{text}</p>
      {children && <p className={styles.link}>{children}</p>}
    </div>
  );
};
