import { getPersonDisplayName } from "@edumarketing/domain";

import { DEFAULT_PORTRAIT_POSITION, Markdown, Photo, PhotoRatio, StaffInitials } from "~components";
import { getImageSrcSet, getImageUrl } from "~services";

import styles from "./TeacherCard.module.scss";
import { TeacherCourses } from "./TeacherCourses";
import type { TeacherCardProps } from "./TeacherCard.types";

// A circle photo (or initials), the name, and the bio the school wrote.
export const TeacherCard = (props: TeacherCardProps) => {
  const { teacher } = props;
  const { person, courses } = teacher;
  const { imagePath, imageAlt, imagePosition, fullName, bioMd } = person;

  return (
    <article className={styles.card}>
      <Photo
        alt={imageAlt ?? ""}
        className={styles.photo}
        fallback={<StaffInitials fullName={fullName} />}
        position={imagePosition ?? DEFAULT_PORTRAIT_POSITION}
        ratio={PhotoRatio.Square}
        sizes="96px"
        src={imagePath ? getImageUrl(imagePath) : null}
        srcSet={imagePath ? getImageSrcSet(imagePath) : undefined}
      />
      <div className={styles.body}>
        <h2 className={styles.name}>{getPersonDisplayName(person)}</h2>
        {bioMd && <Markdown text={bioMd} />}
        {courses.length > 0 && <TeacherCourses courses={courses} />}
      </div>
    </article>
  );
};
