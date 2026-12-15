import cn from "classnames";

import { KIND_CLASSES } from "./EntryLabel.constants";
import styles from "./EntryLabel.module.scss";
import type { EntryLabelProps } from "./EntryLabel.types";

export const EntryLabel = (props: EntryLabelProps) => {
  const { entry, isPast } = props;
  const { kind, text } = entry;

  return <span className={cn(styles.entry, styles[KIND_CLASSES[kind]], isPast && styles.past)}>{text}</span>;
};
