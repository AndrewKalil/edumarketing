import { Link } from "react-router-dom";

import { CategoryBadge, CategoryBadgeSize } from "~components";
import { SUBJECT_AREAS_COPY } from "~constants/copy/academics";

import styles from "./SubjectTile.module.scss";
import type { SubjectTileProps } from "./SubjectTile.types";

// One link: badge, subject name and how many courses.
export const SubjectTile = (props: SubjectTileProps) => {
  const { subjectArea } = props;
  const { category, courseCount, to } = subjectArea;

  return (
    <Link className={styles.tile} to={to}>
      <CategoryBadge colour={category.colour} icon={category.icon} size={CategoryBadgeSize.Large} />
      <span>
        <span className={styles.name}>{category.name}</span>
        <span className={styles.count}>{SUBJECT_AREAS_COPY.courseCount(courseCount)}</span>
      </span>
    </Link>
  );
};
