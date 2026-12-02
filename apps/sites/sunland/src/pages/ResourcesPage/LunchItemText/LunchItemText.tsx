import { LUNCH_COPY } from "~constants/copy/resources";

import { formatDietaryTags, formatPrice } from "../LunchDayRow/LunchDayRow.utils";
import styles from "./LunchItemText.module.scss";
import type { LunchItemTextProps } from "./LunchItemText.types";

export const LunchItemText = (props: LunchItemTextProps) => {
  const { item } = props;
  const { name, price, isSpecial, dietaryTags } = item;

  return (
    <span className={styles.item}>
      {name}
      {price !== null && <span className={styles.price}> · {formatPrice(price)}</span>}
      {isSpecial && <span className={styles.special}>{LUNCH_COPY.special}</span>}
      {dietaryTags.length > 0 && <span className={styles.diet}> {formatDietaryTags(dietaryTags)}</span>}
    </span>
  );
};
