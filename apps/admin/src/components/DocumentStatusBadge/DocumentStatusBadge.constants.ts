import { DocumentDisplayStatus } from "~services";

// Published is plain text; only states that need attention get a tag.
export const DOCUMENT_STATUS_BADGES: Record<DocumentDisplayStatus, { label: string; color: string | null }> = {
  [DocumentDisplayStatus.Draft]: { label: "Draft", color: "default" },
  [DocumentDisplayStatus.Changed]: { label: "Changed", color: "gold" },
  [DocumentDisplayStatus.Archived]: { label: "Archived", color: "default" },
  [DocumentDisplayStatus.Published]: { label: "Published", color: null },
};
