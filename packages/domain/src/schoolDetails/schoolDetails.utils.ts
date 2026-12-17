import {
  DetailSuggestionReason,
  LINE_BREAK_PATTERN,
  MARKDOWN_SPECIAL_PATTERN,
  ONE_LINE_SEPARATOR,
  SCHOOL_DETAILS,
  SchoolDetailKey,
  TRAILING_COMMA_PATTERN,
} from "./schoolDetails.constants";
import type { SchoolDetails } from "../school";
import type { DetailRule, DetailRuleOptions } from "./schoolDetails.types";

export const getDetailValue = (details: SchoolDetails, key: SchoolDetailKey): string | null => {
  const value = details[key]?.trim();
  return value ? value : null;
};

export const getDetailKeyByToken = (token: string): SchoolDetailKey | undefined =>
  Object.values(SchoolDetailKey).find((key) => SCHOOL_DETAILS[key].token === token);

export const getUnsetPlaceholder = (key: SchoolDetailKey): string => `[${SCHOOL_DETAILS[key].token.slice(1, -1)}]`;

export const toOneLine = (value: string): string =>
  value
    .split(LINE_BREAK_PATTERN)
    .map((line) => line.trim().replace(TRAILING_COMMA_PATTERN, ""))
    .filter((line) => line !== "")
    .join(ONE_LINE_SEPARATOR);

export const escapeMarkdown = (value: string): string => value.replace(MARKDOWN_SPECIAL_PATTERN, "\\$&");

const replaceBracket = (options: DetailRuleOptions): string | null => {
  const { key, text } = options;
  const { placeholderPattern, token } = SCHOOL_DETAILS[key];
  return placeholderPattern.test(text) ? text.replace(placeholderPattern, () => token) : null;
};

const replaceSameValue = (options: DetailRuleOptions): string | null => {
  const { key, text, details } = options;
  if (SCHOOL_DETAILS[key].isSameValueIgnored) return null;
  const value = getDetailValue(details, key);
  return value !== null && text.includes(value) ? text.replace(value, () => SCHOOL_DETAILS[key].token) : null;
};

const fillEmptyField = (options: DetailRuleOptions): string | null => {
  const { key, text, rowTexts, canFillEmpty } = options;
  const { keywordPattern, token } = SCHOOL_DETAILS[key];
  if (!canFillEmpty || text.trim() !== "") return null;
  return rowTexts.some((rowText) => rowText !== null && keywordPattern.test(rowText)) ? token : null;
};

// In priority order: the first rule that fits any detail wins.
export const DETAIL_RULES: DetailRule[] = [
  { reason: DetailSuggestionReason.Placeholder, getNextValue: replaceBracket },
  { reason: DetailSuggestionReason.SameValue, getNextValue: replaceSameValue },
  { reason: DetailSuggestionReason.EmptyField, getNextValue: fillEmptyField },
];
