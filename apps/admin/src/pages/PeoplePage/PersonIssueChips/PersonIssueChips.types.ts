import type { PersonFocusField } from "../PeoplePage.constants";
import type { PersonIssue } from "../PeoplePage.types";

export interface PersonIssueChipsProps {
  issues: PersonIssue[];
  // Opens the person's modal focused on the field that fixes the issue.
  onOpen: (focus: PersonFocusField) => void;
}
