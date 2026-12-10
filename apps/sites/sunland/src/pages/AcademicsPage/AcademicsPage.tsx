import { PageHead } from "~components";
import { ACADEMICS_COPY } from "~constants/copy/academics";

import { useAcademicsPage } from "./AcademicsPage.hooks";
import { getDivisionPhoto } from "./AcademicsPage.utils";
import { DivisionSection } from "./DivisionSection";
import { SchoolDaySection } from "./SchoolDaySection";

export const AcademicsPage = () => {
  const { sections, timetables } = useAcademicsPage();

  return (
    <>
      <PageHead current={ACADEMICS_COPY.title} title={ACADEMICS_COPY.title} />
      {sections.map((section, index) => (
        <DivisionSection
          isAfterHead={index === 0}
          key={section.division.id}
          isReversed={index % 2 === 1}
          photo={getDivisionPhoto(section.division)}
          section={section}
        />
      ))}
      <SchoolDaySection timetables={timetables} />
    </>
  );
};
