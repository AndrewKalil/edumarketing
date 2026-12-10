import styles from "./GradeBooks.module.scss";
import type { GradeBooksProps } from "./GradeBooks.types";

export const GradeBooks = (props: GradeBooksProps) => {
  const { bookGrade, isHidden } = props;
  const { grade, courses } = bookGrade;

  return (
    <section aria-labelledby={`books-${grade.id}`} className={styles.grade} hidden={isHidden}>
      <h3 className={styles.title} id={`books-${grade.id}`}>
        {grade.title}
      </h3>
      {courses.map((course) => (
        <div className={styles.course} key={course.courseId}>
          <h4 className={styles.courseName}>{course.courseName}</h4>
          <ul className={styles.books}>
            {course.books.map((book) => (
              <li key={book}>{book}</li>
            ))}
          </ul>
        </div>
      ))}
    </section>
  );
};
