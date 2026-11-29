import { useCallback, useState } from "react";
import type { ChangeEvent, KeyboardEvent } from "react";

import type { CourseCellEditorProps } from "../CourseGrid.types";

const COMMIT_KEYS = new Set(["Enter", "Escape"]);

// A cell's text while it is being typed; it is saved once, when focus leaves (Enter and Escape leave on purpose).
export const useCourseCellEditor = (props: CourseCellEditorProps) => {
  const { cell, subjectId, levelId, onCommit, onDone } = props;
  const [text, setText] = useState(cell.text);

  const onChangeHandler = useCallback((event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value), []);

  const onBlurHandler = useCallback(() => {
    onCommit({ subjectId, levelId, cellId: cell.cellId, previousText: cell.text, text });
    onDone?.();
  }, [onCommit, subjectId, levelId, cell.cellId, cell.text, text, onDone]);

  const onKeyDownHandler = useCallback((event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (!COMMIT_KEYS.has(event.key) || event.shiftKey) return;
    event.preventDefault();
    event.currentTarget.blur();
  }, []);

  return { text, onChangeHandler, onBlurHandler, onKeyDownHandler };
};
