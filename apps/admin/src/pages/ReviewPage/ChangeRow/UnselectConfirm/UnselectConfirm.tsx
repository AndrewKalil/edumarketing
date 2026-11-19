import { Button } from "antd";

import { UNSELECT_CONFIRM_COPY } from "./UnselectConfirm.constants";
import type { UnselectConfirmProps } from "./UnselectConfirm.types";

// A small confirm step inside the row, not a modal: unselecting a change also unselects what depends on it.
export const UnselectConfirm = (props: UnselectConfirmProps) => {
  const { warning, onConfirm, onCancel } = props;

  return (
    <div role="status" className="flex flex-wrap items-center gap-2">
      <span>{warning}</span>
      <Button size="small" type="primary" onClick={onConfirm}>
        {UNSELECT_CONFIRM_COPY.confirm}
      </Button>
      <Button size="small" onClick={onCancel}>
        {UNSELECT_CONFIRM_COPY.cancel}
      </Button>
    </div>
  );
};
