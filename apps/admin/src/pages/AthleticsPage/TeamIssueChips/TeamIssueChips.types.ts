import type { TeamFocusField } from "../AthleticsPage.constants";
import type { TeamIssue } from "../AthleticsPage.types";

export interface TeamIssueChipsProps {
  issues: TeamIssue[];
  onOpen: (focus: TeamFocusField) => void;
}
