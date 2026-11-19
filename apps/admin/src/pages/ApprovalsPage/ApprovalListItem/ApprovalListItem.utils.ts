import type { ApprovalDraft } from "~services";

// "School profile, Branding · 3 changes"
export const getApprovalMeta = (draft: ApprovalDraft): string => {
  const { areas, changeCount } = draft;
  const count = `${changeCount} ${changeCount === 1 ? "change" : "changes"}`;
  return areas.length > 0 ? `${areas.join(", ")} · ${count}` : count;
};
