import type { TeamCoachPerson } from "@edumarketing/domain";

import type { TeamEntry } from "../../AthleticsPage.types";

export interface CoachPickerProps {
  team: TeamEntry;
  coaches: TeamCoachPerson[];
}
