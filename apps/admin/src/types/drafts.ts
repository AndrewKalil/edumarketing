import type { SectionKey } from "~services";

// A draft a non-admin submitted for approval. Shape is provisional until the submit-for-approval ticket.
export interface SubmittedDraft {
  id: string;
  authorName: string;
  sections: SectionKey[];
  changeCount: number;
  submittedAt: string;
}
