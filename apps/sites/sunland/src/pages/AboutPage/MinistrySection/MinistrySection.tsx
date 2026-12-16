import { Section } from "~components";
import { MINISTRY_COPY } from "~constants/copy/about";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AboutSectionId } from "../AboutPage.constants";
import { StaffCard } from "../StaffCard";
import styles from "./MinistrySection.module.scss";
import type { MinistrySectionProps } from "./MinistrySection.types";

// Nothing is shown until the school has added a founder or someone from the ministry team.
export const MinistrySection = (props: MinistrySectionProps) => {
  const { people } = props;

  if (people.length === 0) return null;

  return (
    <Section band={Band.Grey} id={AboutSectionId.Ministry}>
      <h2 className={ui.h2}>{MINISTRY_COPY.heading}</h2>
      <p className={styles.lede}>{MINISTRY_COPY.lede}</p>
      <ul className={styles.list}>
        {people.map((person) => (
          <li key={person.id}>
            <StaffCard person={person} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
