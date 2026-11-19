import type { Term } from "~services";

export interface NormalizeTermInput extends Partial<Term> {
  id: string;
}

export interface UseTermRemovalOptions {
  // Terms as the screen shows them: lets the hook tell a term made in this draft from a live one.
  newTermIds: ReadonlySet<string>;
}
