import type { DraftChange } from "@edumarketing/domain";

export interface GetChangeRowLabelOptions {
  tableName: string;
  // The changes of one row, in order.
  changes: DraftChange[];
  // The row's current name on the live site, when it has one (announcement title, document name).
  liveName?: string | null;
}
