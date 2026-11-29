import { useCallback, useMemo } from "react";
import type { MenuProps } from "antd";

import { COURSE_GRID_COPY, SubjectMenuKey } from "../CourseGrid.constants";
import type { SubjectMenuProps } from "../CourseGrid.types";

export const useSubjectMenu = (props: SubjectMenuProps) => {
  const { row, index, total, handlers } = props;
  const { onMoveSubject, onDuplicateSubject, onRemoveSubject } = handlers;

  const menuItems = useMemo<MenuProps["items"]>(
    () => [
      { key: SubjectMenuKey.MoveUp, label: COURSE_GRID_COPY.moveUp, disabled: index === 0 },
      { key: SubjectMenuKey.MoveDown, label: COURSE_GRID_COPY.moveDown, disabled: index === total - 1 },
      { key: SubjectMenuKey.Duplicate, label: COURSE_GRID_COPY.duplicate },
      { key: SubjectMenuKey.Remove, label: COURSE_GRID_COPY.remove, danger: true },
    ],
    [index, total],
  );

  const onMenuClickHandler = useCallback<NonNullable<MenuProps["onClick"]>>(
    (info) => {
      const { key } = info;
      if (key === SubjectMenuKey.MoveUp) onMoveSubject(row, -1);
      else if (key === SubjectMenuKey.MoveDown) onMoveSubject(row, 1);
      else if (key === SubjectMenuKey.Duplicate) onDuplicateSubject(row);
      else if (key === SubjectMenuKey.Remove) onRemoveSubject(row);
    },
    [row, onMoveSubject, onDuplicateSubject, onRemoveSubject],
  );

  return { menuItems, onMenuClickHandler };
};
