import { PageHead } from "~components";
import { ACADEMICS_COPY, ACADEMICS_PHOTO } from "~constants/copy/academics";

import { useAcademicsPage } from "./AcademicsPage.hooks";
import { CoursesSection } from "./CoursesSection";
import { DivisionSection } from "./DivisionSection";
import { SchoolDaySection } from "./SchoolDaySection";

export const AcademicsPage = () => {
  const { sections, catalog, coursesBand, timetables } = useAcademicsPage();

  return (
    <>
      <PageHead current={ACADEMICS_COPY.title} lede={ACADEMICS_COPY.lede} title={ACADEMICS_COPY.title} />
      {sections.map((section, index) => (
        <DivisionSection
          isAfterHead={index === 0}
          key={section.division.id}
          photo={index === 0 ? ACADEMICS_PHOTO : undefined}
          section={section}
        />
      ))}
      <CoursesSection band={coursesBand} catalog={catalog} />
      <SchoolDaySection timetables={timetables} />
    </>
  );
};
