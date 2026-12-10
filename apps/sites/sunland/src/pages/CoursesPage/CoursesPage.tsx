import { PageHead } from "~components";
import { AppRoute } from "~constants";
import { ACADEMICS_COPY, COURSES_PAGE_COPY } from "~constants/copy/academics";
import { Band } from "~utils";

import { useCoursesPage } from "./CoursesPage.hooks";
import { CoursesSection } from "./CoursesSection";

export const CoursesPage = () => {
  const { catalog } = useCoursesPage();

  return (
    <>
      <PageHead
        current={COURSES_PAGE_COPY.title}
        lede={COURSES_PAGE_COPY.lede}
        parents={[{ label: ACADEMICS_COPY.title, to: AppRoute.Academics }]}
        title={COURSES_PAGE_COPY.title}
      />
      <CoursesSection band={Band.White} catalog={catalog} isAfterHead />
    </>
  );
};
