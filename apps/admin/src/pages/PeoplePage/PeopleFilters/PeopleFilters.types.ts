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
  onTabChange: (tab: PeopleTab) => void;
  onYearChange: (yearId: string) => void;
  onNeedsConsentChange: (isOn: boolean) => void;
}
