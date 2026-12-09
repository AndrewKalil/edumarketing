import { createElement, useMemo } from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import { EditPage, StickyBar } from "~components";
import { useSetPageTitle } from "~hooks";

import { CourseActions } from "./CourseActions";
import { CourseDetailsCard } from "./CourseDetailsCard";
import { COURSE_PAGE_COPY, COURSE_PAGE_ICON_SIZE } from "./CourseEditPage.constants";
import { useCourseEditPage } from "./CourseEditPage.hooks";
import { CourseEditPlaceholder } from "./CourseEditPlaceholder";
import { CourseGradesCard } from "./CourseGradesCard";

// One course: its details, the grades it is taught in, and each grade's books and curriculum. Everything autosaves
// into my draft.
export const CourseEditPage = () => {
  const { isLoading, course, courseRows, categoryOptions, coursesPath, actionsProps } = useCourseEditPage();
  useSetPageTitle(course?.name || COURSE_PAGE_COPY.untitled);

  // createElement keeps the node out of JSX before the return; memoized so the top bar does not loop.
  const actionsNode = useMemo(
    () => (actionsProps === null ? null : createElement(CourseActions, actionsProps)),
    [actionsProps],
  );

  if (isLoading || course === null) return <CourseEditPlaceholder isLoading={isLoading} coursesPath={coursesPath} />;

  return (
    <EditPage actions={actionsNode}>
      <StickyBar>
        <Link
        to={coursesPath}
        className="inline-flex w-fit items-center gap-1 text-sm text-[color:var(--color-muted)] hover:text-[color:var(--color-primary)]"
      >
        <ArrowLeft size={COURSE_PAGE_ICON_SIZE} aria-hidden="true" />
        {COURSE_PAGE_COPY.backToCourses}
        </Link>
      </StickyBar>
      <CourseDetailsCard course={course} categoryOptions={categoryOptions} />
      <CourseGradesCard course={course} courseRows={courseRows} />
    </EditPage>
  );
};
