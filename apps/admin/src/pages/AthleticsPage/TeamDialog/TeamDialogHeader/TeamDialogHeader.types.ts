import type { TeamEntry } from "../../AthleticsPage.types";

export interface TeamDialogHeaderProps {
  entry: TeamEntry;
  isNewTeam: boolean;
  onArchive: () => void;
  onRestore: (teamId: string) => void;
  onDelete: () => void;
}
