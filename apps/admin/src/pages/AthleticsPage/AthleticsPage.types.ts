import type { Honour, Team } from "@edumarketing/domain";

import type { AthleticsStatus, TeamFocusField, TeamIssueKind } from "./AthleticsPage.constants";

export interface NormalizeTeamInput extends Partial<Team> {
  id: string;
}

export interface NormalizeHonourInput extends Partial<Honour> {
  id: string;
}

export interface TeamIssue {
  kind: TeamIssueKind;
  label: string;
  focus: TeamFocusField;
}

export interface TeamEntry extends Team {
  status: AthleticsStatus;
  issues: TeamIssue[];
  // What the website shows as the coach: a staff member's name or the typed name.
  coachDisplayName: string | null;
}

export interface HonourEntry extends Honour {
  status: AthleticsStatus;
  needsConfirming: boolean;
}

export interface GetAthleticsStatusOptions {
  isNew: boolean;
  hasPendingChanges: boolean;
  archivedAt: string | null;
}
