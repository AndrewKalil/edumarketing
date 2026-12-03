import { EmptyNote, Markdown, Section } from "~components";
import { REASONS_COPY } from "~constants/copy/about";
import ui from "~styles/ui.module.scss";

import { AboutSectionId } from "../AboutPage.constants";
import styles from "./ReasonsSection.module.scss";
import type { ReasonsSectionProps } from "./ReasonsSection.types";

export const ReasonsSection = (props: ReasonsSectionProps) => {
  const { reasons } = props;

  return (
    <Section className={ui.split48} id={AboutSectionId.Why}>
      <h2 className={ui.h2}>{REASONS_COPY.heading}</h2>
      {reasons.length > 0 ? (
        <ul className={ui.rows}>
          {reasons.map((reason) => (
            <li key={reason.id}>
              <h3 className={styles.title}>{reason.title}</h3>
              {reason.bodyMd && <Markdown text={reason.bodyMd} />}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyNote text={REASONS_COPY.emptyText} title={REASONS_COPY.emptyTitle} />
      )}
    </Section>
  );
};
