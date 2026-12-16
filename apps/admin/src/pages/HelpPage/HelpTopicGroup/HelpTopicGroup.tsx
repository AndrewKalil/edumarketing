import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

import { HELP_TOPIC_LABELS } from "../HelpPage.constants";
import { HELP_ROW_ICON_SIZE } from "./HelpTopicGroup.constants";
import styles from "./HelpTopicGroup.module.scss";
import type { HelpTopicGroupProps } from "./HelpTopicGroup.types";

export const HelpTopicGroup = (props: HelpTopicGroupProps) => {
  const { group } = props;

  return (
    <section>
      <h2 className={styles.heading}>{HELP_TOPIC_LABELS[group.topic]}</h2>
      <ul className={styles.list}>
        {group.guides.map((guide) => (
          <li key={guide.id}>
            <Link className={styles.row} to={guide.id}>
              <span className={styles.text}>
                <span className={styles.title}>{guide.title}</span>
                <span className={styles.summary}>{guide.summary}</span>
              </span>
              <ChevronRight className={styles.chevron} size={HELP_ROW_ICON_SIZE} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
