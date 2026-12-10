import cn from "classnames";

import { CategoryBadge } from "~components";
import { COURSES_COPY } from "~constants/copy/academics";

import { ALL_OPTION_VALUE, GRADE_SELECT_ID, SUBJECT_SELECT_ID } from "./CourseFilters.constants";
import styles from "./CourseFilters.module.scss";
import type { CourseFiltersProps } from "./CourseFilters.types";

// A grade select and the subject areas: a list on wide screens, a second select on phones.
export const CourseFilters = (props: CourseFiltersProps) => {
  const { grades, subjects, selectedGradeId, activeSubjectId, onGradeChange, onSubjectChange, onSubjectClick } =
    props;

  return (
    <div className={styles.filters}>
      <div className={styles.field}>
        <label className={styles.label} htmlFor={GRADE_SELECT_ID}>
          {COURSES_COPY.grade}
        </label>
        <select
          className={styles.select}
          id={GRADE_SELECT_ID}
          onChange={onGradeChange}
          value={selectedGradeId ?? ALL_OPTION_VALUE}
        >
          <option value={ALL_OPTION_VALUE}>{COURSES_COPY.allGrades}</option>
          {grades.map((grade) => (
            <option key={grade.id} value={grade.id}>
              {grade.title}
            </option>
          ))}
        </select>
      </div>
      <div className={cn(styles.field, styles.phoneOnly)}>
        <label className={styles.label} htmlFor={SUBJECT_SELECT_ID}>
          {COURSES_COPY.subjectArea}
        </label>
        <select
          className={styles.select}
          id={SUBJECT_SELECT_ID}
          onChange={onSubjectChange}
          value={activeSubjectId ?? ALL_OPTION_VALUE}
        >
          <option value={ALL_OPTION_VALUE}>{COURSES_COPY.allSubjectAreas}</option>
          {subjects.map((subject) => (
            <option key={subject.id} value={subject.id}>
              {subject.name}
            </option>
          ))}
        </select>
      </div>
      <nav aria-label={COURSES_COPY.subjectArea} className={styles.wideOnly}>
        <p className={styles.label}>{COURSES_COPY.subjectArea}</p>
        <ul className={styles.subjects}>
          <li>
            <button
              aria-current={activeSubjectId === null}
              className={cn(styles.subject, activeSubjectId === null && styles.active)}
              onClick={onSubjectClick}
              type="button"
              value={ALL_OPTION_VALUE}
            >
              {COURSES_COPY.allSubjectAreas}
            </button>
          </li>
          {subjects.map((subject) => (
            <li key={subject.id}>
              <button
                aria-current={activeSubjectId === subject.id}
                className={cn(styles.subject, activeSubjectId === subject.id && styles.active)}
                onClick={onSubjectClick}
                type="button"
                value={subject.id}
              >
                <CategoryBadge colour={subject.colour} icon={subject.icon} />
                <span>{subject.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
};
