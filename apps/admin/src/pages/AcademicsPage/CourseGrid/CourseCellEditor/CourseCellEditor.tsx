import { Input } from "@kalortech/shared-components";

import { COURSE_GRID_COPY } from "../CourseGrid.constants";
import { useCourseCellEditor } from "./CourseCellEditor.hooks";
import type { CourseCellEditorProps } from "../CourseGrid.types";

// The raw text of one cell. Items are separated by commas; the text is stored exactly as typed.
export const CourseCellEditor = (props: CourseCellEditorProps) => {
  const { ariaLabel, autoFocus = false, isReadOnly = false } = props;
  const { text, onChangeHandler, onBlurHandler, onKeyDownHandler } = useCourseCellEditor(props);

  return (
    <Input.TextArea
      aria-label={ariaLabel}
      value={text}
      autoFocus={autoFocus}
      isReadOnly={isReadOnly}
      autoSize={{ minRows: 1 }}
      placeholder={COURSE_GRID_COPY.notOffered}
      onChange={onChangeHandler}
      onBlur={onBlurHandler}
      onKeyDown={onKeyDownHandler}
    />
  );
};
