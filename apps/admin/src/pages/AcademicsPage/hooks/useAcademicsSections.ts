import { useSectionItems } from "~components";
import { SchoolRoutePath } from "~constants";

import { ACADEMICS_SECTIONS } from "../AcademicsPage.constants";

// The Academics sections this person can open, in menu order, and the one the page is on.
export const useAcademicsSections = () =>
  useSectionItems({ items: ACADEMICS_SECTIONS, rootSegment: SchoolRoutePath.Academics });
