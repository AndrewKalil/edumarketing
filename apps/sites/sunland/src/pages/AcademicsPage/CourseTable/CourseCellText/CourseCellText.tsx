import { COURSES_COPY } from "~constants/copy/academics";

import type { CourseCellTextProps } from "./CourseCellText.types";

export const CourseCellText = (props: CourseCellTextProps) => {
  const { text } = props;

  return text?.trim() ? <>{text}</> : <span aria-label={COURSES_COPY.emptyLabel}>{COURSES_COPY.empty}</span>;
};
