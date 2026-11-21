import { Tooltip } from "antd";
import { TriangleAlert } from "lucide-react";

import type { DocumentIncompleteIconProps } from "../../../DocumentsPage.types";

const ICON_SIZE = 16;
const LABEL_PREFIX = "Needs details";

// Warning on a card whose required details are missing. A real button, so it works with the keyboard and on touch.
export const DocumentIncompleteIcon = (props: DocumentIncompleteIconProps) => {
  const { messages, onOpen } = props;
  const summary = messages.join(". ");

  return (
    <Tooltip
      title={
        <ul className="m-0 list-none p-0">
          {messages.map((message) => (
            <li key={message}>{message}</li>
          ))}
        </ul>
      }
    >
      <button
        type="button"
        aria-label={`${LABEL_PREFIX}: ${summary}`}
        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded border-0 bg-transparent p-0 text-[color:var(--color-warning)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[color:var(--color-ink)]"
        onClick={onOpen}
      >
        <TriangleAlert size={ICON_SIZE} aria-hidden="true" />
      </button>
    </Tooltip>
  );
};
