import type { TeamCoachPerson } from "@edumarketing/domain";

import type { TeamFocusField } from "../AthleticsPage.constants";
import type { TeamEntry } from "../AthleticsPage.types";

export interface TeamDialogProps {
  entry: TeamEntry | null;
  // Active staff, for the coach picker.
  coaches: TeamCoachPerson[];
  isNewTeam: boolean;
  focus: TeamFocusField | null;
  onClose: () => void;
  onArchive: (teamId: string) => void;
  onRestore: (teamId: string) => void;
  onDelete: (teamId: string) => void;
}
