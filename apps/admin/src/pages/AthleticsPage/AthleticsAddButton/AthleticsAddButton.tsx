import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { ATHLETICS_ICON_SIZE } from "../AthleticsPage.constants";
import type { AthleticsAddButtonProps } from "./AthleticsAddButton.types";

// The topbar's primary action: an icon-only plus whose label is the tooltip.
export const AthleticsAddButton = (props: AthleticsAddButtonProps) => {
  const { label, onClick } = props;

  return (
    <Tooltip title={label}>
      <Button type="primary" aria-label={label} icon={<Plus size={ATHLETICS_ICON_SIZE} aria-hidden="true" />} onClick={onClick} />
    </Tooltip>
  );
};
