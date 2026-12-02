import { getEventTeamLink } from "@edumarketing/domain";
import type { EventTeamLink } from "@edumarketing/domain";

import type { SchoolEvent } from "~services";

// The view names a team only while it is live.
export const getTeamLink = (event: SchoolEvent): EventTeamLink | null => {
  const { category, teamId, teamName } = event;
  const teams = teamId && teamName ? [{ id: teamId, name: teamName, archivedAt: null }] : [];
  return getEventTeamLink({ category, teamId }, teams);
};
