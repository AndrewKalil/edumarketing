import type { DivisionOption } from "~hooks";
import type { SchoolYear } from "~services";

import type { PeopleTab } from "../PeoplePage.constants";

export interface PeopleFiltersProps {
  tab: PeopleTab;
  isStaffTab: boolean;
  staffCount: number;
  studentCount: number;
  yearId: string;
  schoolYears: SchoolYear[];
  needsConsentCount: number;
  needsConsentOnly: boolean;
  // "" shows every division.
  divisionId: string;
  divisionOptions: DivisionOption[];
  onTabChange: (tab: PeopleTab) => void;
  onYearChange: (yearId: string) => void;
  onNeedsConsentChange: (isOn: boolean) => void;
  onDivisionChange: (divisionId: string) => void;
}
