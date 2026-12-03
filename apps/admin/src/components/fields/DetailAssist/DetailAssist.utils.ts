import { SCHOOL_DETAILS, getLinkedDetails, resolveSchoolDetails, toPlainText } from "@edumarketing/domain";
import type { KeyboardEvent } from "react";

import { DETAIL_ASSIST_COPY, DetailAssistKey } from "./DetailAssist.constants";
import type { DetailPreviewOptions, DetailSuggestionLabelOptions } from "./DetailAssist.types";

export const isTextEntry = (target: EventTarget): boolean =>
  target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement;

// Tab on its own: Shift+Tab must always move back, and Tab during text composition belongs to the keyboard.
export const isAcceptKey = (event: KeyboardEvent): boolean =>
  event.key === `${DetailAssistKey.Tab}` &&
  !event.shiftKey &&
  !event.ctrlKey &&
  !event.altKey &&
  !event.metaKey &&
  !event.nativeEvent.isComposing;

export const getSuggestionLabel = (options: DetailSuggestionLabelOptions): string => {
  const { detailKey, details } = options;
  const { label, token } = SCHOOL_DETAILS[detailKey];
  return DETAIL_ASSIST_COPY.suggestion(label.toLowerCase(), resolveSchoolDetails({ text: token, details }));
};

// What visitors will read, for a text that holds a reference; otherwise null.
export const getDetailPreview = (options: DetailPreviewOptions): string | null => {
  const { value, details, isMarkdown } = options;
  if (value === null || getLinkedDetails(value).length === 0) return null;
  const text = resolveSchoolDetails({ text: isMarkdown ? toPlainText(value) : value, details });
  return DETAIL_ASSIST_COPY.preview(text);
};
