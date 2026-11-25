import { useCallback } from "react";
import { Button } from "antd";

import { UNDO_TOAST_COPY } from "./UndoToast.constants";
import type { UndoToastProps } from "./UndoToast.types";

// "Term removed. Undo": the content of a short-lived toast offering to take a removal back.
export const UndoToast = (props: UndoToastProps) => {
  const { message, onUndo } = props;
  const onClickHandler = useCallback(() => onUndo(), [onUndo]);

  return (
    <span>
      {message}{" "}
      <Button type="link" size="small" onClick={onClickHandler}>
        {UNDO_TOAST_COPY.undo}
      </Button>
    </span>
  );
};
