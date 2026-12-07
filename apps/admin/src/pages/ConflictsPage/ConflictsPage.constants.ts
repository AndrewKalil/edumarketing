import { ChangeOp } from "@edumarketing/domain";

export const CONFLICTS_PAGE_COPY = {
  title: "Resolve conflicts",
  loading: "Loading clashes",
  failed: "The clashes could not be loaded. Try again in a moment.",
  empty: "Nothing clashes in this draft.",
  back: "Back to approvals",
  adminHint:
    "These changes were made to something that was published while this draft was open. For each one, keep what is published or keep the draft's value.",
  ownerHint:
    "These changes clash with what was published meanwhile. Ask a school admin to resolve them, or start from scratch and re-enter anything that matters.",
  resolveAll: "Resolve all",
  resolving: (done: number, total: number) => `Resolving ${done} of ${total}`,
  resolved: "Clashes resolved.",
  chooseAll: "Choose an option for every change first.",
  someone: "Someone",
  draftOf: (ownerName: string) => `${ownerName}'s draft`,
} as const;

export const CONFLICT_OP_LABELS: Record<ChangeOp, string> = {
  [ChangeOp.Create]: "Created",
  [ChangeOp.Update]: "Changed",
  [ChangeOp.Archive]: "Archived",
  [ChangeOp.Restore]: "Restored",
  [ChangeOp.Delete]: "Deleted",
};

export const CONFLICT_ROW_GONE_COPY = "Removed from the site";
