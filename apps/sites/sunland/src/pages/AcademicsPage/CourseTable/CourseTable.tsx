import { COURSES_COPY } from "~constants/copy/academics";

import { CourseCellText } from "./CourseCellText";
import styles from "./CourseTable.module.scss";
import type { CourseTableProps } from "./CourseTable.types";

// A table on wide screens; one block per subject on narrow ones. CSS shows only one of the two.
export const CourseTable = (props: CourseTableProps) => {
  const { grid } = props;
  const { levels, rows } = grid;

  return (
    <>
      <div className={styles.scroller}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th scope="col">{COURSES_COPY.subject}</th>
              {levels.map((level) => (
                <th key={level.id} scope="col">
                  {level.heading}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ subject, cells }) => (
              <tr key={subject.id}>
                <th scope="row">{subject.name}</th>
                {levels.map((level) => (
                  <td key={level.id}>
                    <CourseCellText text={cells[level.id]?.text} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className={styles.blocks}>
        {rows.map(({ subject, cells }) => (
          <div key={subject.id}>
            <h3 className={styles.subject}>{subject.name}</h3>
            <dl className={styles.list}>
              {levels.map((level) => (
                <div key={level.id}>
                  <dt>{level.heading}</dt>
                  <dd>
                    <CourseCellText text={cells[level.id]?.text} />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </div>
    </>
  );
};
