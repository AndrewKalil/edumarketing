import { Link, generatePath } from "react-router-dom";

import { AppRoute } from "~constants";
import { TEACHERS_COPY } from "~constants/copy/teachers";

import styles from "./TeacherCourses.module.scss";
import type { TeacherCoursesProps } from "./TeacherCourses.types";

// "Teaches": each course is a link to its page.
export const TeacherCourses = (props: TeacherCoursesProps) => {
  const { courses } = props;

  return (
    <div className={styles.root}>
      <span className={styles.label}>{TEACHERS_COPY.teaches}</span>
      <ul className={styles.list}>
        {courses.map(({ id, name, slug }) => (
          <li key={id}>
            <Link className={styles.link} to={generatePath(AppRoute.CourseDetail, { slug })}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
