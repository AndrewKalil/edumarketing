import { LEDGER_COPY } from "~constants/copy/achievements";

import { LedgerFilterChip } from "./LedgerFilterChip";
import { LEDGER_FILTER_OPTIONS } from "./LedgerFilters.constants";
import styles from "./LedgerFilters.module.scss";
import type { LedgerFiltersProps } from "./LedgerFilters.types";

export const LedgerFilters = (props: LedgerFiltersProps) => {
  const { filter, onFilter } = props;

  return (
    <nav aria-label={LEDGER_COPY.filtersLabel}>
      <ul className={styles.list}>
        {LEDGER_FILTER_OPTIONS.map((option) => (
          <LedgerFilterChip filter={option.filter} isActive={filter === option.filter} key={option.filter} label={option.label} onSelect={onFilter} />
        ))}
      </ul>
    </nav>
  );
};
