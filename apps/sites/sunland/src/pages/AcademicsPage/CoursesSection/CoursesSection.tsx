import { EmptyNote, Section } from "~components";
import { COURSES_COPY } from "~constants/copy/academics";
import ui from "~styles/ui.module.scss";

import { AcademicsSectionId } from "../AcademicsPage.constants";
import { CourseTable } from "../CourseTable";
import type { CoursesSectionProps } from "./CoursesSection.types";

export const CoursesSection = (props: CoursesSectionProps) => {
  const { grid } = props;
  const hasCourses = grid.levels.length > 0 && grid.rows.length > 0;

  return (
    <Section className={ui.split48} id={AcademicsSectionId.Courses}>
      <div>
        <h2 className={ui.h2}>{COURSES_COPY.heading}</h2>
        {hasCourses && <p className={ui.muted}>{COURSES_COPY.note}</p>}
      </div>
      {hasCourses ? <CourseTable grid={grid} /> : <EmptyNote text={COURSES_COPY.emptyText} title={COURSES_COPY.emptyTitle} />}
    </Section>
  );
};
