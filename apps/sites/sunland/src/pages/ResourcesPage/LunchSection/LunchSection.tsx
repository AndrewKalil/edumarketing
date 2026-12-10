import { DownloadLink, EmptyNote, Section } from "~components";
import { LUNCH_COPY } from "~constants/copy/resources";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";
import { isImageDocument } from "~utils";

import { LunchMenu } from "../LunchMenu";
import { LunchMenuPhoto } from "../LunchMenuPhoto";
import { ResourcesSectionId } from "../ResourcesPage.constants";
import styles from "./LunchSection.module.scss";
import type { LunchSectionProps } from "./LunchSection.types";

export const LunchSection = (props: LunchSectionProps) => {
  const { lunchWeek, menuDocument } = props;
  // A photo is only the fallback: a posted week menu replaces it.
  const menuPhoto = menuDocument && isImageDocument(menuDocument) ? menuDocument : null;
  const menuPdf = menuDocument && !menuPhoto ? menuDocument : null;

  return (
    <Section className={ui.split48} id={ResourcesSectionId.Lunch}>
      <div>
        <h2 className={ui.h2}>{LUNCH_COPY.heading}</h2>
        <p className={ui.muted}>{LUNCH_COPY.note}</p>
      </div>
      <div className={menuPdf ? styles.columns : undefined}>
        {menuPdf && (
          <p>
            <DownloadLink
              href={getDocumentUrl(menuPdf.filePath)}
              label={`${menuPdf.name} ${LUNCH_COPY.documentSuffix}`}
            />
          </p>
        )}
        {lunchWeek && <LunchMenu lunchWeek={lunchWeek} />}
        {!lunchWeek && menuPhoto && <LunchMenuPhoto document={menuPhoto} />}
        {!lunchWeek && !menuPhoto && <EmptyNote text={LUNCH_COPY.emptyText} title={LUNCH_COPY.emptyTitle} />}
      </div>
    </Section>
  );
};
