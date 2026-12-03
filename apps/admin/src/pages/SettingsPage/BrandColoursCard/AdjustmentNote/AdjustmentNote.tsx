import { Alert } from "antd";

import { toAdjustmentSentence } from "./AdjustmentNote.utils";
import type { AdjustmentNoteProps } from "./AdjustmentNote.types";

export const AdjustmentNote = (props: AdjustmentNoteProps) => {
  const { adjustments } = props;

  return adjustments.map((adjustment) => (
    <Alert key={adjustment.input} type="info" showIcon title={toAdjustmentSentence(adjustment)} />
  ));
};
