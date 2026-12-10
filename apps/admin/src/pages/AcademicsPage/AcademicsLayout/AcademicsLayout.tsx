import { SectionLayout } from "~components";
import { SchoolRoutePath } from "~constants";

import { ACADEMICS_PAGE_COPY, ACADEMICS_SECTIONS } from "../AcademicsPage.constants";

// Academics: the open section on the left, the section menu on the right (a bottom sheet on phones). A course's page
// keeps the menu, with Courses active.
export const AcademicsLayout = () => (
  <SectionLayout
    items={ACADEMICS_SECTIONS}
    menuLabel={ACADEMICS_PAGE_COPY.menuLabel}
    rootSegment={SchoolRoutePath.Academics}
  />
);
