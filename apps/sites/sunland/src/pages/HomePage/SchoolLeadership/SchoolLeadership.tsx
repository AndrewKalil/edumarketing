import cn from "classnames";
import { Link } from "react-router-dom";

import { Section } from "~components";
import { SCHOOL_LEADERS_COPY } from "~constants/copy/home";
import { useSchool } from "~providers";
import ui from "~styles/ui.module.scss";

import { LeaderCard } from "./LeaderCard";
import styles from "./SchoolLeadership.module.scss";
import type { SchoolLeadershipProps } from "./SchoolLeadership.types";

// The school's structure: the principal on top, each division's leader beneath, and that division's team under her.
export const SchoolLeadership = (props: SchoolLeadershipProps) => {
  const { groups, band } = props;
  const { schoolYearLabel } = useSchool();

  return (
    <Section band={band}>
      <div className={styles.header}>
        <h2 className={cn(ui.h2, styles.heading)}>
          {SCHOOL_LEADERS_COPY.heading} <span className={styles.year}>{schoolYearLabel}</span>
        </h2>
        <p className={styles.intro}>{SCHOOL_LEADERS_COPY.intro}</p>
      </div>
      <div className={styles.groups}>
        {groups.map(({ leader, branches }) => (
          <div className={styles.group} key={leader.id}>
            <div className={styles.leader}>
              <LeaderCard person={leader} />
            </div>
            <div className={styles.branches}>
              {branches.map((branch) => (
                <div className={styles.branch} key={branch.leader.id}>
                  <div className={styles.leader}>
                    <LeaderCard person={branch.leader} />
                  </div>
                  {branch.team.length > 0 && (
                    <div className={styles.team}>
                      {branch.team.map((member) => (
                        <div className={styles.leader} key={member.id}>
                          <LeaderCard person={member} />
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className={styles.more}>
        <Link className={cn(ui.button, ui.buttonLine)} to={SCHOOL_LEADERS_COPY.link.to}>
          {SCHOOL_LEADERS_COPY.link.label}
        </Link>
      </p>
    </Section>
  );
};
