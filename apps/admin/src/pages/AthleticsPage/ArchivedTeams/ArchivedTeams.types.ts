import type { TeamEntry } from "../AthleticsPage.types";
import type { TeamRowProps } from "../TeamRow";

export interface ArchivedTeamsProps extends Pick<TeamRowProps, "onOpen" | "onArchive" | "onRestore"> {
  teams: TeamEntry[];
}
