import { useCallback } from "react";
import { Button } from "antd";
import type { MouseEvent } from "react";

import { useDetailAssist } from "./DetailAssist.hooks";
import type { DetailAssistProps } from "./DetailAssist.types";

// Wraps one list-row field: offers to link a school detail, and shows what a linked text reads as.
export const DetailAssist = (props: DetailAssistProps) => {
  const { context, children } = props;
  const { suggestionLabel, preview, onAcceptHandler, onFocusHandler, onBlurHandler, onKeyDownHandler } =
    useDetailAssist(props);

  // Keeps focus in the field, so a click accepts without saving the old text first.
  const onMouseDownHandler = useCallback((event: MouseEvent) => event.preventDefault(), []);

  if (!context) return <>{children}</>;

  return (
    <div onFocus={onFocusHandler} onBlur={onBlurHandler} onKeyDownCapture={onKeyDownHandler}>
      {children}
      <div aria-live="polite">
        {suggestionLabel && (
          <Button
            type="link"
            size="small"
            className="mt-1 !h-auto max-w-full !justify-start !whitespace-normal !p-0 !text-left !text-xs !text-[color:var(--color-muted)] underline [overflow-wrap:anywhere]"
            onMouseDown={onMouseDownHandler}
            onClick={onAcceptHandler}
          >
            {suggestionLabel}
          </Button>
        )}
      </div>
      {preview && <p className="m-0 mt-1 text-xs text-[color:var(--color-muted)] [overflow-wrap:anywhere]">{preview}</p>}
    </div>
  );
};
