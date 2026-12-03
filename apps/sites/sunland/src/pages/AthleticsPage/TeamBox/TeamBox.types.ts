import type { PublicTeam } from "~services";

export interface TeamBoxProps {
  team: PublicTeam;
  // The address names this team.
  isTargeted: boolean;
}

export interface UseTeamBoxOptions {
  teamId: string;
  isTargeted: boolean;
  hasPhoto: boolean;
}
