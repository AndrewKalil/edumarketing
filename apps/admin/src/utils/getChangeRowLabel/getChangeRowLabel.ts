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

// "School profile", or "New Announcement: Sports day" for a created row. No live-data lookup yet:
// the first content ticket that needs names adds it here.
export const getChangeRowLabel = (options: GetChangeRowLabelOptions): string => {
  const { tableName, changes } = options;
  const tableLabel = CHANGE_TABLE_LABELS[tableName] ?? DEFAULT_TABLE_LABEL;
  const created = changes.find((change) => change.op === `${ChangeOp.Create}`);
  if (!created) return tableLabel;
  const title = getCreatedTitle(created);
  return title ? `New ${tableLabel}: ${title}` : `New ${tableLabel}`;
};
