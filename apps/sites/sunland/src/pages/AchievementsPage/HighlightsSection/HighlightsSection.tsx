import { Section } from "~components";
import { HIGHLIGHTS_COPY } from "~constants/copy/achievements";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { HighlightCard } from "./HighlightCard";
import styles from "./HighlightsSection.module.scss";
import type { HighlightsSectionProps } from "./HighlightsSection.types";

export const HighlightsSection = (props: HighlightsSectionProps) => {
  const { highlights } = props;

  return (
    <Section band={Band.Tint} isAfterHead>
      <h2 className={ui.h2}>{HIGHLIGHTS_COPY.heading}</h2>
      <ul className={styles.cards}>
        {highlights.map((highlight) => (
          <HighlightCard highlight={highlight} key={`${highlight.kind}-${highlight.id}`} />
        ))}
      </ul>
    </Section>
  );
};
