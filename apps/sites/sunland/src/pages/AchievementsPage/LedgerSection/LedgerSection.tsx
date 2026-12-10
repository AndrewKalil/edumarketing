import { EmptyNote, Section } from "~components";
import { ACHIEVEMENTS_COPY, LEDGER_COPY } from "~constants/copy/achievements";
import ui from "~styles/ui.module.scss";

import { LedgerFilters } from "./LedgerFilters";
import styles from "./LedgerSection.module.scss";
import { getEmptyText } from "./LedgerSection.utils";
import { LedgerYear } from "./LedgerYear";
import type { LedgerSectionProps } from "./LedgerSection.types";

// Left: the heading and filter chips. Right: one group per year, newest first.
export const LedgerSection = (props: LedgerSectionProps) => {
  const { filter, groups, onFilter } = props;

  return (
    <Section className={ui.split48}>
      <div>
        <h2 className={ui.h2}>{LEDGER_COPY.heading}</h2>
        <p className={styles.intro}>{LEDGER_COPY.intro}</p>
        <LedgerFilters filter={filter} onFilter={onFilter} />
      </div>
      {groups.length > 0 ? (
        <ul className={ui.rows}>
          {groups.map((group) => (
            <LedgerYear group={group} key={group.yearLabel} />
          ))}
        </ul>
      ) : (
        <EmptyNote text={getEmptyText(filter)} title={ACHIEVEMENTS_COPY.emptyTitle} />
      )}
    </Section>
  );
};
