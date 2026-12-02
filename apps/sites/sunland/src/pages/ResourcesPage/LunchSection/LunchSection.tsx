import { DownloadLink, EmptyNote, Section } from "~components";
import { LUNCH_COPY } from "~constants/copy/resources";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { LunchMenu } from "../LunchMenu";
import { ResourcesSectionId } from "../ResourcesPage.constants";
import styles from "./LunchSection.module.scss";
import type { LunchSectionProps } from "./LunchSection.types";

export const LunchSection = (props: LunchSectionProps) => {
  const { lunchWeek, menuDocument } = props;

  return (
    <Section className={ui.split48} id={ResourcesSectionId.Lunch}>
      <div>
        <h2 className={ui.h2}>{LUNCH_COPY.heading}</h2>
        <p className={ui.muted}>{LUNCH_COPY.note}</p>
      </div>
      <div className={styles.columns}>
        <div>
          <p>{LUNCH_COPY.price}</p>
          {menuDocument && (
            <p>
              <DownloadLink
                href={getDocumentUrl(menuDocument.filePath)}
                label={`${menuDocument.name} ${LUNCH_COPY.documentSuffix}`}
              />
            </p>
          )}
        </div>
        {lunchWeek ? (
          <LunchMenu lunchWeek={lunchWeek} />
        ) : (
          <EmptyNote text={LUNCH_COPY.emptyText} title={LUNCH_COPY.emptyTitle} />
        )}
      </div>
    </Section>
  );
};
