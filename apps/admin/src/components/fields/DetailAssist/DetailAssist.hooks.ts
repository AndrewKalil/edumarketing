import { useCallback, useState } from "react";
import { getDetailSuggestion } from "@edumarketing/domain";
import type { FocusEvent, KeyboardEvent } from "react";

import { useSchoolDetails } from "~hooks";

import { DetailAssistKey } from "./DetailAssist.constants";
import { getDetailPreview, getSuggestionLabel, isAcceptKey, isTextEntry } from "./DetailAssist.utils";
import type { DetailAssistProps, UseDetailAssistResult } from "./DetailAssist.types";

// Offers the link while a text input of the field has focus, and takes Tab and Esc only while the offer shows.
export const useDetailAssist = (props: DetailAssistProps): UseDetailAssistResult => {
  const { value, context, isMarkdown = false, onAccept } = props;
  const { details } = useSchoolDetails();
  const [isFocused, setIsFocused] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  const suggestion =
    context && isFocused && !isDismissed ? getDetailSuggestion({ value, details, ...context }) : null;
  const nextValue = suggestion?.nextValue ?? null;

  const onAcceptHandler = useCallback(() => {
    if (nextValue !== null) onAccept(nextValue);
  }, [nextValue, onAccept]);

  const onFocusHandler = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (isTextEntry(event.target)) setIsFocused(true);
  }, []);

  const onBlurHandler = useCallback((event: FocusEvent<HTMLDivElement>) => {
    if (event.currentTarget.contains(event.relatedTarget)) return;
    setIsFocused(false);
    setIsDismissed(false);
  }, []);

  // Runs in the capture phase, so it comes before the Markdown editor's own Tab handling.
  const onKeyDownHandler = useCallback(
    (event: KeyboardEvent<HTMLDivElement>) => {
      if (nextValue === null || !isTextEntry(event.target)) return;
      const isDismissKey = event.key === `${DetailAssistKey.Escape}`;
      if (!isDismissKey && !isAcceptKey(event)) return;
      event.preventDefault();
      event.stopPropagation();
      if (isDismissKey) setIsDismissed(true);
      else onAccept(nextValue);
    },
    [nextValue, onAccept],
  );

  return {
    suggestionLabel: suggestion ? getSuggestionLabel({ detailKey: suggestion.key, details }) : null,
    preview: context ? getDetailPreview({ value, details, isMarkdown }) : null,
    onAcceptHandler,
    onFocusHandler,
    onBlurHandler,
    onKeyDownHandler,
  };
};
