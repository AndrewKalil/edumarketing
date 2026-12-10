import type { PersonGender } from "@edumarketing/domain";

import type { ImageFields } from "~types";

import type { HONOURS_VIEW, TEAMS_VIEW } from "./athletics.constants";

export type AthleticsViewName = typeof HONOURS_VIEW | typeof TEAMS_VIEW;

export interface PublicTeam extends ImageFields {
  id: string;
  name: string;
  groupsText: string | null;
  // Typed by hand, used when no staff member is chosen.
  coachName: string | null;
  coachPersonHonorific: string | null;
  coachPersonFullName: string | null;
  coachPersonGender: PersonGender | null;
  sortOrder: number;
}

export interface PublicHonour extends ImageFields {
  id: string;
  yearLabel: string;
  title: string;
  description: string | null;
  isFeatured: boolean;
  teamId: string | null;
  teamName: string | null;
  sortOrder: number;
}
