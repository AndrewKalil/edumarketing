import { Button, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { UNIFORM_GRID_ICON_SIZE, UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import type { UniformsAddGroupButtonProps } from "./UniformsAddGroupButton.types";

// The topbar's primary action: an icon-only plus whose label is the tooltip.
export const UniformsAddGroupButton = (props: UniformsAddGroupButtonProps) => {
  const { onClick } = props;

  return (
    <Tooltip title={UNIFORMS_PAGE_COPY.addGroup}>
      <Button
        type="primary"
        aria-label={UNIFORMS_PAGE_COPY.addGroup}
        icon={<Plus size={UNIFORM_GRID_ICON_SIZE} aria-hidden="true" />}
        onClick={onClick}
      />
    </Tooltip>
  );
};
