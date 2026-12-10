import cn from "classnames";
import { Link } from "react-router-dom";

import { EmptyNote, Section } from "~components";
import { AppRoute } from "~constants";
import { LEADERSHIP_COPY } from "~constants/copy/about";
import { TEACHERS_COPY } from "~constants/copy/teachers";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { AboutSectionId } from "../AboutPage.constants";
import { StaffCard } from "../StaffCard";
import styles from "./LeadershipSection.module.scss";
import { getAlsoLeadsText, getLeadershipLede } from "./LeadershipSection.utils";
import type { LeadershipSectionProps } from "./LeadershipSection.types";

export const LeadershipSection = (props: LeadershipSectionProps) => {
  const { rows } = props;
  const { schoolYearLabel } = useSchool();

  return (
    <Section band={Band.Tint} id={AboutSectionId.Leadership}>
      <h2 className={ui.h2}>{LEADERSHIP_COPY.heading}</h2>
      {rows.length > 0 ? (
        <>
          <p className={styles.lede}>{getLeadershipLede(schoolYearLabel)}</p>
          <ul className={ui.rows}>
            {rows.map(({ divisionId, divisionName, depth, alsoLeads, leader }) => (
              <li className={styles.row} key={divisionId}>
                <div className={cn(styles.division, depth > 0 && styles.subdivision)}>
                  <h3 className={styles.name}>{divisionName}</h3>
                  {alsoLeads.length > 0 && <p className={styles.also}>{getAlsoLeadsText(alsoLeads)}</p>}
                </div>
                <StaffCard person={leader} />
              </li>
            ))}
          </ul>
        </>
      ) : (
        <EmptyNote isOnTint text={LEADERSHIP_COPY.emptyText} title={LEADERSHIP_COPY.emptyTitle} />
      )}
      <p className={styles.teachers}>
        <Link className={ui.more} to={AppRoute.Teachers}>
          {TEACHERS_COPY.meetLink}
        </Link>
      </p>
    </Section>
  );
};
