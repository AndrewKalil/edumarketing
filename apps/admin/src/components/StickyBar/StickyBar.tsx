import styles from "./StickyBar.module.scss";
import type { StickyBarProps } from "./StickyBar.types";

export const StickyBar = (props: StickyBarProps) => {
  const { children } = props;

  return <div className={styles.bar}>{children}</div>;
};
