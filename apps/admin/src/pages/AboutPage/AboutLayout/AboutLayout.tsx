import { SectionLayout } from "~components";
import { SchoolRoutePath } from "~constants";

import { ABOUT_PAGE_COPY, ABOUT_SECTIONS } from "../AboutPage.constants";
import { useAboutBadgeCounts } from "../hooks";

// About: the open section on the left, the section menu on the right (a bottom sheet on phones).
export const AboutLayout = () => {
  const badgeCounts = useAboutBadgeCounts();

  return (
    <SectionLayout
      items={ABOUT_SECTIONS}
      menuLabel={ABOUT_PAGE_COPY.menuLabel}
      rootSegment={SchoolRoutePath.About}
      badgeCounts={badgeCounts}
    />
  );
};
