import { useCallback, useState } from "react";
import { hasPlaceholderText } from "@edumarketing/domain";

import { CourseCellEditor } from "../CourseCellEditor";
import {
  CELL_ITEM_CLASS,
  CELL_NONE_CLASS,
  CELL_PLACEHOLDER_ITEM_CLASS,
  CELL_VIEW_CLASS,
  COURSE_GRID_COPY,
} from "../CourseGrid.constants";
import { getKeyedItems } from "../CourseGrid.utils";
import type { CourseCellProps } from "../CourseGrid.types";

// One cell of the desktop grid. At rest it reads like the public table (one chip per item); click to edit the text.
export const CourseCell = (props: CourseCellProps) => {
  const { subject, level, cell, isReadOnly, onCommit } = props;
  const [isEditing, setIsEditing] = useState(false);
  const onEditHandler = useCallback(() => setIsEditing(true), []);
  const onDoneHandler = useCallback(() => setIsEditing(false), []);

  const ariaLabel = COURSE_GRID_COPY.editCell(subject.name, level.heading);
  const items = getKeyedItems(cell.text);

  if (isEditing) {
    return (
      <CourseCellEditor
        ariaLabel={ariaLabel}
        cell={cell}
        subjectId={subject.id}
        levelId={level.id}
        autoFocus
        onCommit={onCommit}
        onDone={onDoneHandler}
      />
    );
  }

  return (
    <button type="button" className={CELL_VIEW_CLASS} aria-label={ariaLabel} disabled={isReadOnly} onClick={onEditHandler}>
      {items.length === 0 ? (
        <span className={CELL_NONE_CLASS}>{COURSE_GRID_COPY.notOffered}</span>
      ) : (
        items.map((item) => (
          <span key={item.key} className={hasPlaceholderText(item.text) ? CELL_PLACEHOLDER_ITEM_CLASS : CELL_ITEM_CLASS}>
            {item.text}
          </span>
        ))
      )}
    </button>
  );
};
