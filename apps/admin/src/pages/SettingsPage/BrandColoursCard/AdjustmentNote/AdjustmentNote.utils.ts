import type { ThemeAdjustment } from "@edumarketing/domain";

import { ADJUSTMENT_INPUT_LABELS, SEVERE_ADJUSTMENT_SENTENCE } from "./AdjustmentNote.constants";

export const toAdjustmentSentence = (adjustment: ThemeAdjustment): string => {
  const { input, from, to, reason, isSevere } = adjustment;
  const sentence = `${ADJUSTMENT_INPUT_LABELS[input]} ${from} is saved as ${to}. ${reason}`;
  return isSevere ? `${sentence} ${SEVERE_ADJUSTMENT_SENTENCE}` : sentence;
};
