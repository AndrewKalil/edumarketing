import { EmptyNote, Section } from "~components";
import { AcademicsSectionId } from "~constants";
import { COURSES_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";
import { Band } from "~utils";

import { CourseFilters } from "../CourseFilters";
import { CourseList } from "../CourseList";
import { useCourseFilters } from "./CoursesSection.hooks";
import type { CoursesSectionProps } from "./CoursesSection.types";

// Filters on the left, the courses grouped by subject area on the right.
export const CoursesSection = (props: CoursesSectionProps) => {
  const { catalog, band } = props;
  const { view, onGradeChangeHandler, onSubjectChangeHandler, onSubjectClickHandler } = useCourseFilters(catalog);
  const { selectedGrade, subjects, activeSubjectId, groups } = view;
  const hasCourses = catalog.courses.length > 0;

  return (
    <Section band={band} className={ui.split48} id={AcademicsSectionId.Courses}>
      <div>
        <h2 className={ui.h2}>{COURSES_COPY.heading}</h2>
        {hasCourses && (
          <CourseFilters
            activeSubjectId={activeSubjectId}
            grades={catalog.grades}
            onGradeChange={onGradeChangeHandler}
            onSubjectChange={onSubjectChangeHandler}
            onSubjectClick={onSubjectClickHandler}
            selectedGradeId={selectedGrade?.id ?? null}
            subjects={subjects}
          />
        )}
      </div>
      {groups.length > 0 ? (
        <CourseList groups={groups} />
      ) : (
        <EmptyNote
          isOnTint={band !== Band.White}
          text={COURSES_COPY.emptyText}
          title={selectedGrade ? COURSES_COPY.noCoursesFor(selectedGrade.title) : COURSES_COPY.emptyTitle}
        />
      )}
    </Section>
  );
};
