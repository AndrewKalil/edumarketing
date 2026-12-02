import type { HistoryItem, JsonValue, Principle, Reason } from "@edumarketing/domain";

import { AboutTab } from "./AboutPage.constants";
import type { NormalizeHistoryItemInput, NormalizePrincipleInput, NormalizeReasonInput } from "./AboutPage.types";

export const normalizeReason = (row: NormalizeReasonInput): Reason => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  title: row.title ?? "",
  bodyMd: row.bodyMd ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizeHistoryItem = (row: NormalizeHistoryItemInput): HistoryItem => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  yearLabel: row.yearLabel ?? "",
  bodyMd: row.bodyMd ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

export const normalizePrinciple = (row: NormalizePrincipleInput): Principle => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  title: row.title ?? "",
  bodyMd: row.bodyMd ?? "",
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
  publishedAt: row.publishedAt ?? null,
});

// App-shaped values of a new, empty row of each list.
export const getNewReasonValues = (sortOrder: number): Record<string, JsonValue> => ({
  title: "",
  bodyMd: null,
  sortOrder,
});

export const getNewHistoryItemValues = (sortOrder: number): Record<string, JsonValue> => ({
  yearLabel: "",
  bodyMd: "",
  sortOrder,
});

export const getNewPrincipleValues = (sortOrder: number): Record<string, JsonValue> => ({
  title: "",
  bodyMd: "",
  sortOrder,
});

// App-shaped values that copy a row (a duplicate, or an undone removal).
export const getReasonValues = (row: Reason, sortOrder: number): Record<string, JsonValue> => ({
  title: row.title,
  bodyMd: row.bodyMd,
  sortOrder,
});

export const getHistoryItemValues = (row: HistoryItem, sortOrder: number): Record<string, JsonValue> => ({
  yearLabel: row.yearLabel,
  bodyMd: row.bodyMd,
  sortOrder,
});

export const getPrincipleValues = (row: Principle, sortOrder: number): Record<string, JsonValue> => ({
  title: row.title,
  bodyMd: row.bodyMd,
  sortOrder,
});

export const getReasonName = (row: Reason): string => row.title || "new reason";
export const getHistoryItemName = (row: HistoryItem): string => row.yearLabel || "new moment";
export const getPrincipleName = (row: Principle): string => row.title || "new principle";

export const parseAboutTab = (value: string | null): AboutTab =>
  Object.values(AboutTab).find((tab) => tab === value) ?? AboutTab.Reasons;
