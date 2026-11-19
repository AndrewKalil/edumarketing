import { Button, Tooltip } from "antd";
import { Pencil } from "lucide-react";

import { LOCK_INDICATOR_COPY } from "./LockIndicator.constants";

const ICON_SIZE = 15;

export const LockIndicatorFree = (props: { isPending: boolean; onStart: () => Promise<boolean> }) => {
  const { isPending, onStart } = props;
  return (
    <Tooltip title={LOCK_INDICATOR_COPY.startEditing} placement="bottomRight">
      <Button type="text" icon={<Pencil size={ICON_SIZE} />} loading={isPending} onClick={onStart} />
    </Tooltip>
  );
};
