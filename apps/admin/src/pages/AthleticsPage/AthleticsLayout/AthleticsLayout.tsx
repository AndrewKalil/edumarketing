import { SectionLayout } from "~components";
import { SchoolRoutePath } from "~constants";

import { ATHLETICS_PAGE_COPY, ATHLETICS_SECTIONS } from "../AthleticsPage.constants";

// Athletics: the open section on the left, the section menu on the right (a bottom sheet on phones).
export const AthleticsLayout = () => (
  <SectionLayout
    items={ATHLETICS_SECTIONS}
    menuLabel={ATHLETICS_PAGE_COPY.menuLabel}
    rootSegment={SchoolRoutePath.Athletics}
  />
);
