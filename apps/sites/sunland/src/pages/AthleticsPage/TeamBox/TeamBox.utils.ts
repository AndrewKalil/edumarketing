import { getPersonDisplayName } from "@edumarketing/domain";

import type { PublicTeam } from "~services";

// The chosen staff member, else the name typed on the team, else nothing.
export const getCoachName = (team: PublicTeam): string | null => {
  const { coachPersonFullName, coachPersonHonorific, coachName } = team;
  if (coachPersonFullName) {
    return getPersonDisplayName({ honorific: coachPersonHonorific, fullName: coachPersonFullName });
  }
  return coachName?.trim() || null;
};
