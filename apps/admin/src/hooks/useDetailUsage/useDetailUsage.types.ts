import type { DraftChange } from "@edumarketing/domain";

export interface DetailUsage {
  // The card title in the admin.
  listLabel: string;
  count: number;
}

// One admin list whose rows can link to a school detail.
export interface DetailUsageSource {
  tableName: string;
  listLabel: string;
  getQueryKey: (schoolId: string) => string[];
  getRows: (schoolId: string) => Promise<object[]>;
  // The camelCase properties of a row that hold text.
  textColumns: string[];
}

export interface CountDetailUsageOptions {
  sources: DetailUsageSource[];
  // Live rows of each source, in the same order.
  liveRows: object[][];
  changes: DraftChange[];
}
