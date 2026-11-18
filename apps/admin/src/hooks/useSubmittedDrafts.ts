import type { SubmittedDraft } from "~types";

// Stable reference for "none yet" so consumers do not re-render on every read.
const NO_SUBMITTED_DRAFTS: SubmittedDraft[] = [];

// Stub until the submit-for-approval ticket: no drafts are ever awaiting approval.
export const useSubmittedDrafts = (): SubmittedDraft[] => NO_SUBMITTED_DRAFTS;
