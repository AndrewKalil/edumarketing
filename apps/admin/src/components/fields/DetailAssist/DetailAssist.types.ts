import type { FocusEvent, KeyboardEvent, ReactNode } from "react";
import type { SchoolDetailKey, SchoolDetails } from "@edumarketing/domain";

import type { DetailContext } from "../fields.types";

export interface DetailAssistProps {
  // The field's local value, so the assist reacts while typing.
  value: string | null;
  // Without it the field is shown on its own.
  context?: DetailContext;
  isMarkdown?: boolean;
  onAccept: (nextValue: string) => void;
  children: ReactNode;
}

export interface UseDetailAssistResult {
  suggestionLabel: string | null;
  preview: string | null;
  onAcceptHandler: () => void;
  onFocusHandler: (event: FocusEvent<HTMLDivElement>) => void;
  onBlurHandler: (event: FocusEvent<HTMLDivElement>) => void;
  onKeyDownHandler: (event: KeyboardEvent<HTMLDivElement>) => void;
}

export interface DetailSuggestionLabelOptions {
  detailKey: SchoolDetailKey;
  details: SchoolDetails;
}

export interface DetailPreviewOptions {
  value: string | null;
  details: SchoolDetails;
  isMarkdown: boolean;
}
