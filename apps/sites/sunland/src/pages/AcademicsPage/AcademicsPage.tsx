import { PageHead } from "~components";
import { ACADEMICS_COPY, ELEMENTARY_PHOTO } from "~constants/copy/academics";
import { Band } from "~utils";

import { AcademicsSectionId } from "./AcademicsPage.constants";
import { useAcademicsPage } from "./AcademicsPage.hooks";
import { CoursesSection } from "./CoursesSection";
import { DivisionSection } from "./DivisionSection";
import { SchoolDaySection } from "./SchoolDaySection";

export const AcademicsPage = () => {
  const { elementary, high, grid, timetables } = useAcademicsPage();

  return (
    <>
      <PageHead current={ACADEMICS_COPY.title} lede={ACADEMICS_COPY.lede} title={ACADEMICS_COPY.title} />
      <DivisionSection isAfterHead division={elementary} id={AcademicsSectionId.Elementary} photo={ELEMENTARY_PHOTO} />
      <DivisionSection band={Band.Tint} division={high} id={AcademicsSectionId.High} />
      <CoursesSection grid={grid} />
      <SchoolDaySection timetables={timetables} />
    </>
  );
};
