import { Link } from "react-router-dom";

import { CategoryBadge } from "~components";
import { COURSES_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";

import styles from "./CourseList.module.scss";
import type { CourseListProps } from "./CourseList.types";

// Each row is one link to the course page.
export const CourseList = (props: CourseListProps) => {
  const { groups } = props;

  return (
    <div className={styles.groups}>
      {groups.map(({ category, rows }) => (
        <div key={category.id}>
          <h3 className={styles.category}>
            <CategoryBadge colour={category.colour} icon={category.icon} />
            {category.name}
          </h3>
          <ul className={styles.rows}>
            {rows.map(({ course, rangeLabel, to }) => (
              <li key={course.id}>
                <Link className={styles.row} to={to}>
                  <b className={styles.name}>{course.name}</b>
                  <span className={styles.range}>{rangeLabel}</span>
                  <span className={ui.more}>{COURSES_COPY.details}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
