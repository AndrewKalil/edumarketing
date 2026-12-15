import type { SchoolDetails, SchoolProfile } from "@edumarketing/domain";

// What the athletics page shows under "Joining a team", as I see it (live plus my draft).
export interface AthleticsSettings {
  showRequirements: boolean;
  requirementsMd: string | null;
}

// The portal addresses the website's top bar links to, as I see them (live plus my draft).
export interface PortalSettings {
  parentPortalUrl: string | null;
  teacherPortalUrl: string | null;
}

export interface UseSchoolDetailsResult {
  schoolId: string;
  profile: SchoolProfile | null;
  details: SchoolDetails;
  athletics: AthleticsSettings;
  portals: PortalSettings;
  isLoading: boolean;
}
