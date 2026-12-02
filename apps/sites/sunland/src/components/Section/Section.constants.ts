import { Band } from "~utils";

import styles from "./Section.module.scss";

export const BAND_CLASSES: Record<Band, string> = {
  [Band.White]: styles.white,
  [Band.Tint]: styles.tint,
  [Band.Grey]: styles.grey,
};
