import { Button } from "antd";
import { Pencil } from "lucide-react";

import { LOCK_INDICATOR_COPY } from "./LockIndicator.constants";

const ICON_SIZE = 15;

export const LockIndicatorFree = (props: { isPending: boolean; onStart: () => Promise<boolean> }) => {
  const { isPending, onStart } = props;
  return (
    <Button type="text" icon={<Pencil size={ICON_SIZE} />} loading={isPending} onClick={onStart}>
      {LOCK_INDICATOR_COPY.startEditing}
    </Button>
  );
};
