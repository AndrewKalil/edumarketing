import type { SchoolDetails, SchoolProfile } from "@edumarketing/domain";

export interface UseSchoolDetailsResult {
  schoolId: string;
  profile: SchoolProfile | null;
  details: SchoolDetails;
  isLoading: boolean;
}
