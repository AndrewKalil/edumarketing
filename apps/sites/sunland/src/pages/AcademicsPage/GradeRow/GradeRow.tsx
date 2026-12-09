import cn from "classnames";
import { Link } from "react-router-dom";

import { SmartImage } from "~components";
import { AcademicsSearchParam, AcademicsSectionId, AppRoute } from "~constants";
import { DIVISION_COPY } from "~constants/copy/academics";
import { getImageSrcSet, getImageUrl } from "~services";
import ui from "~styles/ui.module.scss";

import styles from "./GradeRow.module.scss";
import type { GradeRowProps } from "./GradeRow.types";

// Title, description and a link that filters the course list to this grade.
export const GradeRow = (props: GradeRowProps) => {
  const { grade } = props;
  const { id, title, description, imagePath, imageAlt, imagePosition } = grade;

  return (
    <li className={cn(styles.row, imagePath && styles.withThumb)}>
      {imagePath && (
        <SmartImage
          alt={imageAlt ?? ""}
          className={styles.thumb}
          position={imagePosition}
          sizes="72px"
          src={getImageUrl(imagePath)}
          srcSet={getImageSrcSet(imagePath)}
        />
      )}
      <div>
        <b className={styles.title}>{title}</b>
        {description && <p className={styles.description}>{description}</p>}
        <Link
          className={ui.more}
          to={{
            pathname: AppRoute.Academics,
            search: `?${AcademicsSearchParam.Grade}=${id}`,
            hash: AcademicsSectionId.Courses,
          }}
        >
          {DIVISION_COPY.coursesFor(title)}
        </Link>
      </div>
    </li>
  );
};
