import { EmptyNote, Markdown, Section } from "~components";
import { PRINCIPLES_COPY } from "~constants/copy/about";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AboutSectionId } from "../AboutPage.constants";
import styles from "./PrinciplesSection.module.scss";
import type { PrinciplesSectionProps } from "./PrinciplesSection.types";

export const PrinciplesSection = (props: PrinciplesSectionProps) => {
  const { principles } = props;

  return (
    <Section band={Band.Grey} id={AboutSectionId.Principles}>
      <h2 className={ui.h2}>{PRINCIPLES_COPY.heading}</h2>
      {principles.length > 0 ? (
        <>
          <p className={styles.lede}>{PRINCIPLES_COPY.lede}</p>
          <div className={styles.columns}>
            {principles.map((principle) => (
              <div className={styles.principle} key={principle.id}>
                <h3 className={styles.title}>{principle.title}</h3>
                {principle.bodyMd && <Markdown text={principle.bodyMd} />}
              </div>
            ))}
          </div>
        </>
      ) : (
        <EmptyNote isOnTint text={PRINCIPLES_COPY.emptyText} title={PRINCIPLES_COPY.emptyTitle} />
      )}
    </Section>
  );
};
