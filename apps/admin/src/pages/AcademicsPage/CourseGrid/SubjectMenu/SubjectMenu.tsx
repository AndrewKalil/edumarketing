import { Button, Dropdown } from "antd";
import { MoreHorizontal } from "lucide-react";

import { COURSE_GRID_COPY, COURSE_GRID_ICON_SIZE } from "../CourseGrid.constants";
import { useSubjectMenu } from "./SubjectMenu.hooks";
import type { SubjectMenuProps } from "../CourseGrid.types";

// The overflow menu of one subject row: move, duplicate, remove.
export const SubjectMenu = (props: SubjectMenuProps) => {
  const { row } = props;
  const { menuItems, onMenuClickHandler } = useSubjectMenu(props);

  return (
    <Dropdown menu={{ items: menuItems, onClick: onMenuClickHandler }} trigger={["click"]} placement="bottomRight">
      <Button
        type="text"
        aria-label={COURSE_GRID_COPY.actionsFor(row.subject.name || COURSE_GRID_COPY.unnamedSubject)}
        icon={<MoreHorizontal size={COURSE_GRID_ICON_SIZE} aria-hidden="true" />}
      />
    </Dropdown>
  );
};
