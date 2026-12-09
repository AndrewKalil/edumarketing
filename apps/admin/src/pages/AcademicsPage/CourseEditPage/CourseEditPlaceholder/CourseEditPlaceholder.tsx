import { Empty, Spin } from "antd";
import { Link } from "react-router-dom";

import { COURSE_PAGE_COPY } from "../CourseEditPage.constants";
import type { CourseEditPlaceholderProps } from "./CourseEditPlaceholder.types";

// Shown while the course loads, or when the address points at one that does not exist (or was archived).
export const CourseEditPlaceholder = (props: CourseEditPlaceholderProps) => {
  const { isLoading, coursesPath } = props;

  return (
    <>
      {isLoading && <Spin aria-label={COURSE_PAGE_COPY.loading} />}
      {!isLoading && (
        <Empty description={COURSE_PAGE_COPY.notFound}>
          <Link to={coursesPath}>{COURSE_PAGE_COPY.backToCourses}</Link>
        </Empty>
      )}
    </>
  );
};
