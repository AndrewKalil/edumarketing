export const DRAFT_ACTION_COPY = {
  submitted: "Sent for approval.",
  recalled: "Recalled. You can keep editing.",
  sentBack: "Sent back with your note.",
  discarded: "Draft discarded.",
  noChanges: "Add a change before submitting.",
  hasConflicts: "Resolve the clash first.",
  failed: "Something went wrong. Try again.",
} as const;

// Server messages (see submit_draft) mapped to short copy.
export const NO_CHANGES_MESSAGE = "Draft has no changes";
export const HAS_CONFLICTS_MESSAGE = "Draft has conflicts";
