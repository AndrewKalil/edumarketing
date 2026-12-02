import cn from "classnames";

import { PersonPortrait, Section } from "~components";
import { LEADERSHIP_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import styles from "./LeadershipStrip.module.scss";
import type { LeadershipStripProps } from "./LeadershipStrip.types";

export const LeadershipStrip = (props: LeadershipStripProps) => {
  const { students, band } = props;
  const { schoolYearLabel } = useSchool();

  return (
    <Section band={band}>
      <div className={cn(ui.split57, styles.header)}>
        <h2 className={cn(ui.h2, styles.heading)}>
          {LEADERSHIP_COPY.heading} <span className={styles.year}>{schoolYearLabel}</span>
        </h2>
        <p className={styles.intro}>{LEADERSHIP_COPY.intro}</p>
      </div>
      <div className={ui.grid4}>
        {students.map((student) => (
          <PersonPortrait key={student.id} person={student} />
        ))}
      </div>
    </Section>
  );
};
