import type { Term } from "~services";

export interface TermsListProps {
  terms: Term[];
  overlapNames: Map<string, string[]>;
  isReadOnly: boolean;
  onReorder: (items: Term[]) => void;
  onRemove: (term: Term) => void;
}
