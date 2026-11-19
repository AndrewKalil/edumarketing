import { useCallback, useState } from "react";

import { toDisplayText } from "../ChangeValue.utils";
import { TEXT_VALUE_COPY, TEXT_VALUE_PREVIEW_LENGTH } from "./TextValue.constants";
import type { ChangeValueProps } from "../ChangeValue.types";

// Long text is cut after a preview and expands on request.
export const TextValue = (props: ChangeValueProps) => {
  const { value } = props;
  const [isExpanded, setIsExpanded] = useState(false);
  const text = toDisplayText(value);
  const onToggleHandler = useCallback(() => setIsExpanded((current) => !current), []);
  const isLong = text.length > TEXT_VALUE_PREVIEW_LENGTH;

  if (!isLong) return <span className="break-words">{text}</span>;

  return (
    <span className="break-words">
      {isExpanded ? text : `${text.slice(0, TEXT_VALUE_PREVIEW_LENGTH)}…`}{" "}
      <button
        type="button"
        className="cursor-pointer border-0 bg-transparent p-0 font-semibold underline text-[color:var(--color-primary)]"
        onClick={onToggleHandler}
      >
        {isExpanded ? TEXT_VALUE_COPY.less : TEXT_VALUE_COPY.more}
      </button>
    </span>
  );
};
