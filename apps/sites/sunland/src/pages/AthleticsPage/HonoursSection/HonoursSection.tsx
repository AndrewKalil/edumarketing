import { Link } from "react-router-dom";

import { EmptyNote, Section } from "~components";
import { AppRoute } from "~constants";
import { HONOURS_COPY } from "~constants/copy/athletics";
import ui from "~styles/ui.module.scss";

import { AthleticsSectionId } from "../AthleticsPage.constants";
import styles from "./HonoursSection.module.scss";
import type { HonoursSectionProps } from "./HonoursSection.types";

export const HonoursSection = (props: HonoursSectionProps) => {
  const { years } = props;

  return (
    <Section className={ui.split48} id={AthleticsSectionId.Honours}>
      <h2 className={ui.h2}>{HONOURS_COPY.heading}</h2>
      {years.length > 0 ? (
        <div>
          <ul className={ui.rows}>
            {years.map((year) => (
              <li className={styles.row} key={year.yearLabel}>
                <span className={styles.year}>{year.yearLabel}</span>
                <ul className={styles.honours}>
                  {year.honours.map((honour) => (
                    <li key={honour.id}>{honour.title}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className={styles.closing}>{HONOURS_COPY.closing}</p>
          <Link className={ui.more} to={AppRoute.Achievements}>
            {HONOURS_COPY.seeAll}
          </Link>
        </div>
      ) : (
        <EmptyNote text={HONOURS_COPY.emptyText} title={HONOURS_COPY.emptyTitle} />
      )}
    </Section>
  );
};
