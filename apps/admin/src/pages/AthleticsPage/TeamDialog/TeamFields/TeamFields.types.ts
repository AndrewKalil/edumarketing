import type { TeamCoachPerson } from "@edumarketing/domain";

import type { TeamEntry } from "../../AthleticsPage.types";

export interface TeamFieldsProps {
  team: TeamEntry;
  coaches: TeamCoachPerson[];
}
