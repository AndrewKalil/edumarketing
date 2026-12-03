import { EmptyNote, Section } from "~components";
import { LEADERSHIP_COPY } from "~constants/copy/about";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AboutSectionId } from "../AboutPage.constants";
import { StaffCard } from "../StaffCard";
import styles from "./LeadershipSection.module.scss";
import { getLeadershipLede } from "./LeadershipSection.utils";
import type { LeadershipSectionProps } from "./LeadershipSection.types";

export const LeadershipSection = (props: LeadershipSectionProps) => {
  const { staff } = props;
  const { schoolYearLabel } = useSchool();

  return (
    <Section band={Band.Tint} id={AboutSectionId.Leadership}>
      <h2 className={ui.h2}>{LEADERSHIP_COPY.heading}</h2>
      {staff.length > 0 ? (
        <>
          <p className={styles.lede}>{getLeadershipLede(schoolYearLabel)}</p>
          <div className={styles.staff}>
            {staff.map((person) => (
              <StaffCard key={person.id} person={person} />
            ))}
          </div>
        </>
      ) : (
        <EmptyNote isOnTint text={LEADERSHIP_COPY.emptyText} title={LEADERSHIP_COPY.emptyTitle} />
      )}
    </Section>
  );
};
