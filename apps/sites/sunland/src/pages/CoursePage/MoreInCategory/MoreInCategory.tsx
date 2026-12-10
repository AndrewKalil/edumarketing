import { Link, generatePath } from "react-router-dom";

import { AcademicsSearchParam, AppRoute } from "~constants";
import { COURSE_PAGE_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";

import type { MoreInCategoryProps } from "./MoreInCategory.types";

export const MoreInCategory = (props: MoreInCategoryProps) => {
  const { category, courses } = props;

  return (
    <div>
      <h2 className={ui.h2}>{COURSE_PAGE_COPY.moreIn(category.name)}</h2>
      <ul className={ui.rows}>
        {courses.map(({ id, name, slug }) => (
          <li key={id}>
            <Link className={ui.more} to={generatePath(AppRoute.CourseDetail, { slug })}>
              {name}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        className={ui.more}
        to={{ pathname: AppRoute.Courses, search: `?${AcademicsSearchParam.Subject}=${category.id}` }}
      >
        {COURSE_PAGE_COPY.allInCategory(category.name)}
      </Link>
    </div>
  );
};
