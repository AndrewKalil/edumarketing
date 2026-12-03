import { ABOUT_COPY } from "~constants/copy/about";

import styles from "./ThemeQuote.module.scss";

export const ThemeQuote = () => (
  <figure className={styles.theme}>
    <q className={styles.quote}>{ABOUT_COPY.quote}</q>
    <figcaption className={styles.source}>{ABOUT_COPY.quoteSource}</figcaption>
  </figure>
);
