import { useCallback } from "react";
import { Button } from "antd";

import { TERMS_PAGE_COPY } from "../TermsPage.constants";
import type { UndoToastProps } from "./UndoToast.types";

// "Term removed. Undo": shown for a few seconds after a term is removed.
export const UndoToast = (props: UndoToastProps) => {
  const { onUndo } = props;
  const onClickHandler = useCallback(() => onUndo(), [onUndo]);

  return (
    <span>
      {TERMS_PAGE_COPY.removed}{" "}
      <Button type="link" size="small" onClick={onClickHandler}>
        {TERMS_PAGE_COPY.undo}
      </Button>
    </span>
  );
};
