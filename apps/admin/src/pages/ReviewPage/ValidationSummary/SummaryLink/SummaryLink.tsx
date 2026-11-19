import { useCallback } from "react";

import { SUMMARY_LINK_COPY } from "./SummaryLink.constants";
import type { SummaryLinkProps } from "./SummaryLink.types";

// One error line; when it belongs to a change, a button focuses that row.
export const SummaryLink = (props: SummaryLinkProps) => {
  const { item, onGoToChange } = props;
  const { changeId, label, message } = item;

  const onClickHandler = useCallback(() => {
    if (changeId) onGoToChange(changeId);
  }, [changeId, onGoToChange]);

  return (
    <>
      {label ? <strong>{`${label}: `}</strong> : null}
      <span>{message}</span>
      {changeId ? (
        <>
          {" "}
          <button
            type="button"
            className="cursor-pointer border-0 bg-transparent p-0 font-semibold underline text-[color:var(--color-primary)]"
            onClick={onClickHandler}
          >
            {SUMMARY_LINK_COPY.goTo}
          </button>
        </>
      ) : null}
    </>
  );
};
