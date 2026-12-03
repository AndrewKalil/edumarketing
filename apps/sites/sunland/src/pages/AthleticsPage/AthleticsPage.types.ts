import type { HonourYearGroup } from "@edumarketing/domain";

import type { PublicHonour, PublicTeam, School, SchoolDocument } from "~services";

export interface AthleticsData {
  // Only the tab title needs it before the page renders.
  school: School;
  teams: PublicTeam[];
  honours: PublicHonour[];
  documents: SchoolDocument[];
}

export interface AthleticsView {
  teams: PublicTeam[];
  years: HonourYearGroup<PublicHonour>[];
  permissionForm: SchoolDocument | null;
}
