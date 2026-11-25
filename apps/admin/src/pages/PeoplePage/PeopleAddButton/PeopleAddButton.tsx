import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { PEOPLE_ICON_SIZE } from "../PeoplePage.constants";
import type { PeopleAddButtonProps } from "./PeopleAddButton.types";

// The topbar's primary action: an icon-only plus whose label is the tooltip.
export const PeopleAddButton = (props: PeopleAddButtonProps) => {
  const { label, onClick } = props;

  return (
    <Tooltip title={label}>
      <Button type="primary" aria-label={label} icon={<Plus size={PEOPLE_ICON_SIZE} aria-hidden="true" />} onClick={onClick} />
    </Tooltip>
  );
};
