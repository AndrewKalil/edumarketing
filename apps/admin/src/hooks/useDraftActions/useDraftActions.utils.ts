import {
  DRAFT_ACTION_COPY,
  HAS_CONFLICTS_MESSAGE,
  NO_CHANGES_MESSAGE,
} from "./useDraftActions.constants";

export const getDraftActionErrorMessage = (error: Error): string => {
  if (error.message.includes(NO_CHANGES_MESSAGE)) return DRAFT_ACTION_COPY.noChanges;
  if (error.message.includes(HAS_CONFLICTS_MESSAGE)) return DRAFT_ACTION_COPY.hasConflicts;
  return DRAFT_ACTION_COPY.failed;
};
