import { AchievementKind } from "@edumarketing/domain";

import { LEDGER_COPY } from "~constants/copy/achievements";

import styles from "./LedgerYear.module.scss";
import type { LedgerYearProps } from "./LedgerYear.types";

// One year: its label, then every achievement and honour of that year, academic first.
export const LedgerYear = (props: LedgerYearProps) => {
  const { group } = props;

  return (
    <li className={styles.row}>
      <span className={styles.year}>{group.yearLabel}</span>
      <ul className={styles.items}>
        {group.items.map((item) => (
          <li key={`${item.kind}-${item.id}`}>
            <p className={styles.kind}>{item.kind === AchievementKind.Academic ? LEDGER_COPY.academic : LEDGER_COPY.athletics}</p>
            <p className={styles.title}>{item.title}</p>
            {item.description && <p className={styles.description}>{item.description}</p>}
          </li>
        ))}
      </ul>
    </li>
  );
};
