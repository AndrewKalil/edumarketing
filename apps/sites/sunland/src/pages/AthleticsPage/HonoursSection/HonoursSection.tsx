import { Link } from "react-router-dom";

import { EmptyNote, Photo, PhotoRatio, Section } from "~components";
import { AppRoute } from "~constants";
import { HONOURS_COPY } from "~constants/copy/athletics";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { AthleticsSectionId } from "../AthleticsPage.constants";
import { HONOUR_THUMBNAIL_SIZES } from "./HonoursSection.constants";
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
                    <li className={styles.honour} key={honour.id}>
                      {honour.imagePath && (
                        <Photo
                          alt={honour.imageAlt ?? ""}
                          className={styles.thumbnail}
                          position={honour.imagePosition}
                          ratio={PhotoRatio.Square}
                          sizes={HONOUR_THUMBNAIL_SIZES}
                          src={getImageUrl(honour.imagePath)}
                          srcSet={getImageSrcSet(honour.imagePath)}
                        />
                      )}
                      <div>
                        <p className={styles.title}>{honour.title}</p>
                        {honour.description && <p className={styles.description}>{honour.description}</p>}
                      </div>
                    </li>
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
