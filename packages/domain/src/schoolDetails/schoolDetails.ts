import { DETAIL_TOKEN_PATTERN, SCHOOL_DETAILS, SchoolDetailKey } from "./schoolDetails.constants";
import {
  DETAIL_RULES,
  escapeMarkdown,
  getDetailKeyByToken,
  getDetailValue,
  getUnsetPlaceholder,
  toOneLine,
} from "./schoolDetails.utils";
import type { DetailSuggestion, DetailSuggestionOptions, ResolveSchoolDetailsOptions } from "./schoolDetails.types";

// Every known reference replaced by the school's value. An unset value becomes "[phone]", "[office hours]", ...
// Line breaks in a value become ", ". Unknown text in braces is left alone.
export const resolveSchoolDetails = (options: ResolveSchoolDetailsOptions): string => {
  const { text, details, isMarkdown = false } = options;
  return text.replace(DETAIL_TOKEN_PATTERN, (token) => {
    const key = getDetailKeyByToken(token);
    if (!key) return token;
    const value = getDetailValue(details, key);
    if (value === null) return getUnsetPlaceholder(key);
    const line = toOneLine(value);
    return isMarkdown ? escapeMarkdown(line) : line;
  });
};

export const getLinkedDetails = (text: string | null | undefined): SchoolDetailKey[] =>
  Object.values(SchoolDetailKey).filter((key) => Boolean(text?.includes(SCHOOL_DETAILS[key].token)));

// How many of the texts link to the detail.
export const countDetailLinks = (texts: (string | null | undefined)[], key: SchoolDetailKey): number =>
  texts.filter((text) => getLinkedDetails(text).includes(key)).length;

// Never invents surrounding words: a suggestion only swaps text for a reference, or fills an empty field with one.
export const getDetailSuggestion = (options: DetailSuggestionOptions): DetailSuggestion | null => {
  const text = options.value ?? "";
  const linked = getLinkedDetails(text);
  const offered = Object.values(SchoolDetailKey).filter(
    (key) => getDetailValue(options.details, key) !== null && !linked.includes(key),
  );
  for (const rule of DETAIL_RULES) {
    for (const key of offered) {
      const nextValue = rule.getNextValue({ ...options, key, text });
      if (nextValue !== null) return { key, reason: rule.reason, nextValue };
    }
  }
  return null;
};
