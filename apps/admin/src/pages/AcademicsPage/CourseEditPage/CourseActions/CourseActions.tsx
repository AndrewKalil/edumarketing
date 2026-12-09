import { Button, Tooltip } from "antd";
import { Archive, Copy, Trash2 } from "lucide-react";

import { useIsReadOnly } from "~hooks";

import { COURSE_ACTION_ICON_SIZE, COURSE_ACTIONS_COPY } from "../CourseEditPage.constants";
import { useCourseActions } from "./CourseActions.hooks";
import type { CourseActionsProps } from "./CourseActions.types";

// Duplicate, Archive and Delete as icon buttons in the top bar.
export const CourseActions = (props: CourseActionsProps) => {
  const { canDelete, isDeletable, onDuplicateHandler, onArchiveHandler, onDeleteHandler } = useCourseActions(props);
  const isReadOnly = useIsReadOnly();

  return (
    <div className="flex items-center gap-1">
      <Tooltip title={COURSE_ACTIONS_COPY.duplicate} placement="bottomRight">
        <Button
          type="text"
          aria-label={COURSE_ACTIONS_COPY.duplicate}
          disabled={isReadOnly}
          icon={<Copy size={COURSE_ACTION_ICON_SIZE} aria-hidden="true" />}
          onClick={onDuplicateHandler}
        />
      </Tooltip>
      <Tooltip title={COURSE_ACTIONS_COPY.archive} placement="bottomRight">
        <Button
          type="text"
          aria-label={COURSE_ACTIONS_COPY.archive}
          disabled={isReadOnly}
          icon={<Archive size={COURSE_ACTION_ICON_SIZE} aria-hidden="true" />}
          onClick={onArchiveHandler}
        />
      </Tooltip>
      {canDelete && (
        <Tooltip
          title={isDeletable ? COURSE_ACTIONS_COPY.delete : COURSE_ACTIONS_COPY.deleteDisabled}
          placement="bottomRight"
        >
          <span>
            <Button
              type="text"
              danger
              aria-label={COURSE_ACTIONS_COPY.delete}
              disabled={isReadOnly || !isDeletable}
              icon={<Trash2 size={COURSE_ACTION_ICON_SIZE} aria-hidden="true" />}
              onClick={onDeleteHandler}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};
