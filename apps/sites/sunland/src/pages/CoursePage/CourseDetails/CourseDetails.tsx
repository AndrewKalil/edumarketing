import { COURSE_PAGE_COPY } from "~constants/copy/academics";

import styles from "./CourseDetails.module.scss";
import type { CourseDetailsProps } from "./CourseDetails.types";

export const CourseDetails = (props: CourseDetailsProps) => {
  const { subjectArea, taughtIn } = props;

  return (
    <dl className={styles.list}>
      {subjectArea && (
        <div className={styles.item}>
          <dt>{COURSE_PAGE_COPY.subjectArea}</dt>
          <dd>{subjectArea}</dd>
        </div>
      )}
      {taughtIn && (
        <div className={styles.item}>
          <dt>{COURSE_PAGE_COPY.taughtIn}</dt>
          <dd>{taughtIn}</dd>
        </div>
      )}
    </dl>
  );
};
