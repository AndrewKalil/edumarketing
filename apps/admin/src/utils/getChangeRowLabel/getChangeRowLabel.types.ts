import type { DraftChange } from "@edumarketing/domain";

export interface GetChangeRowLabelOptions {
  tableName: string;
  // The changes of one row, in order.
  changes: DraftChange[];
}
