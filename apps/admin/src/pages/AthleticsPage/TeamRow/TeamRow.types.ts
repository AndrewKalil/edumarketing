import type { TeamFocusField } from "../AthleticsPage.constants";
import type { TeamEntry } from "../AthleticsPage.types";

export interface TeamRowProps {
  team: TeamEntry;
  onOpen: (teamId: string, focus?: TeamFocusField) => void;
  onArchive: (teamId: string) => void;
  onRestore: (teamId: string) => void;
}
