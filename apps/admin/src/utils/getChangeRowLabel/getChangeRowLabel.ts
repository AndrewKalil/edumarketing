import { ChangeOp } from "@edumarketing/domain";
import type { DraftChange } from "@edumarketing/domain";

import { CHANGE_TABLE_LABELS, DEFAULT_TABLE_LABEL, ROW_TITLE_FIELDS } from "~constants";

import type { GetChangeRowLabelOptions } from "./getChangeRowLabel.types";

const getCreatedTitle = (change: DraftChange): string | null => {
  const { newValue } = change;
  if (typeof newValue !== "object" || newValue === null || Array.isArray(newValue)) return null;
  const titleField = ROW_TITLE_FIELDS.find((field) => typeof newValue[field] === "string");
  const title = titleField ? newValue[titleField] : null;
  return typeof title === "string" && title !== "" ? title : null;
};

// The latest name set by a pending update of a title field, so a rename shows its new name at once.
const getUpdatedTitle = (changes: DraftChange[]): string | null => {
  const renames = changes.filter(
    (change) =>
      change.op === `${ChangeOp.Update}` &&
      change.field !== null &&
      (ROW_TITLE_FIELDS as readonly string[]).includes(change.field) &&
      typeof change.newValue === "string" &&
      change.newValue !== "",
  );
  const latest = renames[renames.length - 1];
  return typeof latest?.newValue === "string" ? latest.newValue : null;
};

// "School profile", "Announcement: Sports day", or "New Announcement: Sports day" for a created row.
export const getChangeRowLabel = (options: GetChangeRowLabelOptions): string => {
  const { tableName, changes, liveName } = options;
  const tableLabel = CHANGE_TABLE_LABELS[tableName] ?? DEFAULT_TABLE_LABEL;
  const created = changes.find((change) => change.op === `${ChangeOp.Create}`);
  const title = getUpdatedTitle(changes) ?? (created ? getCreatedTitle(created) : null) ?? liveName ?? null;
  if (created) return title ? `New ${tableLabel}: ${title}` : `New ${tableLabel}`;
  return title ? `${tableLabel}: ${title}` : tableLabel;
};
