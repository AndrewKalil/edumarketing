import type { SchoolDetails, SchoolProfile } from "@edumarketing/domain";

// What the athletics page shows under "Joining a team", as I see it (live plus my draft).
export interface AthleticsSettings {
  showRequirements: boolean;
  requirementsMd: string | null;
}

export interface UseSchoolDetailsResult {
  schoolId: string;
  profile: SchoolProfile | null;
  details: SchoolDetails;
  athletics: AthleticsSettings;
  isLoading: boolean;
}
