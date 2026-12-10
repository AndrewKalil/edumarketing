import { SectionLayout } from "~components";
import { SchoolRoutePath } from "~constants";

import { ADMISSIONS_PAGE_COPY, ADMISSIONS_SECTIONS } from "../AdmissionsPage.constants";

// Admissions: the open section on the left, the section menu on the right (a bottom sheet on phones).
export const AdmissionsLayout = () => (
  <SectionLayout
    items={ADMISSIONS_SECTIONS}
    menuLabel={ADMISSIONS_PAGE_COPY.menuLabel}
    rootSegment={SchoolRoutePath.Admissions}
  />
);
