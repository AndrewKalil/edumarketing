import { MAIN_CONTENT_ID } from "~constants";
import { SKIP_LINK_LABEL } from "~constants/copy/shell";

import styles from "./SkipLink.module.scss";

export const SkipLink = () => (
  <a className={styles.link} href={`#${MAIN_CONTENT_ID}`}>
    {SKIP_LINK_LABEL}
  </a>
);
