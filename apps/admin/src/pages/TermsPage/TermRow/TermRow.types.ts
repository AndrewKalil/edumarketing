import type { Term } from "~services";

export interface TermRowProps {
  term: Term;
  // Names of the terms whose dates overlap this one; empty when none.
  overlapNames: string[];
  onRemove: (term: Term) => void;
}
