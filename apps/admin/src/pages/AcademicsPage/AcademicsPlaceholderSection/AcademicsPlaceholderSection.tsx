import { useSetPageTitle } from "~hooks";

import { ACADEMICS_PAGE_COPY, ACADEMICS_SECTIONS } from "../AcademicsPage.constants";
import type { AcademicsPlaceholderSectionProps } from "./AcademicsPlaceholderSection.types";

// Divisions, Grades and Courses until tickets 84 to 86 build them.
export const AcademicsPlaceholderSection = (props: AcademicsPlaceholderSectionProps) => {
  const { section } = props;
  const label = ACADEMICS_SECTIONS.find((item) => item.section === section)?.label ?? ACADEMICS_PAGE_COPY.title;
  useSetPageTitle(label);

  return <p className="m-0 text-sm text-[color:var(--color-muted)]">{ACADEMICS_PAGE_COPY.placeholder}</p>;
};
