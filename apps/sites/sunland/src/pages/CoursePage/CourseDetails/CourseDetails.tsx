import { Link } from "react-router-dom";

import { CategoryBadge } from "~components";
import { AcademicsSearchParam, AppRoute } from "~constants";
import { COURSE_PAGE_COPY } from "~constants/copy/academics";

import styles from "./CourseDetails.module.scss";
import type { CourseDetailsProps } from "./CourseDetails.types";

export const CourseDetails = (props: CourseDetailsProps) => {
  const { category, taughtIn } = props;

  return (
    <dl className={styles.list}>
      {category && (
        <div className={styles.item}>
          <dt>{COURSE_PAGE_COPY.subjectArea}</dt>
          <dd className={styles.subject}>
            <CategoryBadge colour={category.colour} icon={category.icon} />
            <Link
              className={styles.subjectLink}
              to={{ pathname: AppRoute.Courses, search: `?${AcademicsSearchParam.Subject}=${category.id}` }}
            >
              {category.name}
            </Link>
          </dd>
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
