import { EmptyNote, Markdown, Section } from "~components";
import { HISTORY_COPY } from "~constants/copy/about";
import { useDetailText } from "~hooks";
import ui from "~styles/ui.module.scss";

import { AboutSectionId } from "../AboutPage.constants";
import styles from "./HistorySection.module.scss";
import type { HistorySectionProps } from "./HistorySection.types";

export const HistorySection = (props: HistorySectionProps) => {
  const { items } = props;
  const { toText, toMarkdown } = useDetailText();

  return (
    <Section className={ui.split48} id={AboutSectionId.History}>
      <div>
        <h2 className={ui.h2}>{HISTORY_COPY.heading}</h2>
        {items.length > 0 && <p className={ui.muted}>{HISTORY_COPY.note}</p>}
      </div>
      {items.length > 0 ? (
        <ul className={ui.rows}>
          {items.map((item) => (
            <li className={styles.row} key={item.id}>
              <span className={styles.year}>{toText(item.yearLabel)}</span>
              {item.bodyMd && <Markdown text={toMarkdown(item.bodyMd)} />}
            </li>
          ))}
        </ul>
      ) : (
        <EmptyNote text={HISTORY_COPY.emptyText} title={HISTORY_COPY.emptyTitle} />
      )}
    </Section>
  );
};
