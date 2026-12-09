import { AcademicsSectionId } from "~constants";

// Used when a name has no letters or digits to make an address from.
export const FALLBACK_DIVISION_ANCHOR = "division";

export const RESERVED_ANCHORS: string[] = Object.values(AcademicsSectionId);
