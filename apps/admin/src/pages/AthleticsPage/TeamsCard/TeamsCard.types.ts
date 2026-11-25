import type { TeamEntry } from "../AthleticsPage.types";
import type { TeamRowProps } from "../TeamRow";

export interface TeamsCardProps extends Pick<TeamRowProps, "onOpen" | "onArchive" | "onRestore"> {
  activeTeams: TeamEntry[];
  archivedTeams: TeamEntry[];
  onAdd: () => void;
  onReorder: (teams: TeamEntry[]) => void;
}
