import { ARCHIVED_AT_FIELD, ChangeOp, SchoolDetailKey, applyDraftChanges, countDetailLinks } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { SCHOOL_PROFILES_TABLE } from "~services";

import { DETAIL_FIELD_KEYS } from "./useDetailUsage.constants";
import type { CountDetailUsageOptions, DetailUsage } from "./useDetailUsage.types";

// A change to a school detail that list rows can link to.
export const isDetailChange = (change: DraftChange): boolean =>
  change.tableName === SCHOOL_PROFILES_TABLE &&
  change.op === `${ChangeOp.Update}` &&
  change.field !== null &&
  change.field in DETAIL_FIELD_KEYS;

// One text per row that is still on the list once the draft is applied, so a row counts once per detail.
const getRowTexts = (options: CountDetailUsageOptions): string[][] => {
  const { sources, liveRows, changes } = options;
  return sources.map((source, index) =>
    applyDraftChanges<Record<string, unknown>>({
      liveRows: (liveRows[index] ?? []).map((row) => Object.fromEntries(Object.entries(row))),
      changes,
      tableName: source.tableName,
    })
      .filter((overlayRow) => !overlayRow.row[ARCHIVED_AT_FIELD])
      .map((overlayRow) =>
        source.textColumns
          .map((column) => overlayRow.row[column])
          .filter((value): value is string => typeof value === "string")
          .join("\n"),
      ),
  );
};

export const countDetailUsage = (options: CountDetailUsageOptions): Record<SchoolDetailKey, DetailUsage[]> => {
  const rowTexts = getRowTexts(options);
  const getUsage = (key: SchoolDetailKey): DetailUsage[] =>
    options.sources
      .map((source, index) => ({ listLabel: source.listLabel, count: countDetailLinks(rowTexts[index] ?? [], key) }))
      .filter((usage) => usage.count > 0);

  return {
    [SchoolDetailKey.Phone]: getUsage(SchoolDetailKey.Phone),
    [SchoolDetailKey.Email]: getUsage(SchoolDetailKey.Email),
    [SchoolDetailKey.OfficeHours]: getUsage(SchoolDetailKey.OfficeHours),
    [SchoolDetailKey.Address]: getUsage(SchoolDetailKey.Address),
    [SchoolDetailKey.BankName]: getUsage(SchoolDetailKey.BankName),
    [SchoolDetailKey.BankCode]: getUsage(SchoolDetailKey.BankCode),
    [SchoolDetailKey.BankBranch]: getUsage(SchoolDetailKey.BankBranch),
    [SchoolDetailKey.BankBranchCode]: getUsage(SchoolDetailKey.BankBranchCode),
    [SchoolDetailKey.BankAccountName]: getUsage(SchoolDetailKey.BankAccountName),
    [SchoolDetailKey.BankAccountNumber]: getUsage(SchoolDetailKey.BankAccountNumber),
    [SchoolDetailKey.BusinessOfficeHours]: getUsage(SchoolDetailKey.BusinessOfficeHours),
    [SchoolDetailKey.BusinessOfficeEmail]: getUsage(SchoolDetailKey.BusinessOfficeEmail),
  };
};
