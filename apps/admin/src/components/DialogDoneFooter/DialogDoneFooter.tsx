import { Button } from "antd";

import { DIALOG_DONE_FOOTER_COPY } from "./DialogDoneFooter.constants";
import type { DialogDoneFooterProps } from "./DialogDoneFooter.types";

// Footer of a dialog whose fields autosave to the draft: the note on the left, Done on the right.
export const DialogDoneFooter = (props: DialogDoneFooterProps) => {
  const { onDone } = props;

  return (
    <div className="flex items-center justify-between gap-3">
      <span className="text-left text-sm text-[color:var(--color-muted)]">{DIALOG_DONE_FOOTER_COPY.note}</span>
      <Button type="primary" onClick={onDone}>
        {DIALOG_DONE_FOOTER_COPY.done}
      </Button>
    </div>
  );
};
