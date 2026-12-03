import { DownloadLink, Section } from "~components";
import { JOIN_COPY } from "~constants/copy/athletics";
import { getDocumentUrl } from "~services";
import ui from "~styles/ui.module.scss";

import { AthleticsSectionId } from "../AthleticsPage.constants";
import styles from "./JoinSection.module.scss";
import type { JoinSectionProps } from "./JoinSection.types";

export const JoinSection = (props: JoinSectionProps) => {
  const { form } = props;

  return (
    <Section id={AthleticsSectionId.Join}>
      <div className={ui.measure}>
        <h2 className={ui.h2}>{JOIN_COPY.heading}</h2>
        {JOIN_COPY.body.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {form && (
          <p className={styles.form}>
            <DownloadLink href={getDocumentUrl(form.filePath)} label={JOIN_COPY.form} />
          </p>
        )}
      </div>
    </Section>
  );
};
