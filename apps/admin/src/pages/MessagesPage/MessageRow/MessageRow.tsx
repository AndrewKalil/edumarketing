import { useCallback } from "react";
import { formatRelative } from "@edumarketing/domain";
import { Tag } from "antd";
import cn from "classnames";
import { ChevronRight } from "lucide-react";

import { getMessagePreview } from "../MessagesPage.utils";
import type { MessageRowProps } from "./MessageRow.types";

const CHEVRON_SIZE = 14;

// One message. Unread rows are bold; text is plain, never HTML.
export const MessageRow = (props: MessageRowProps) => {
  const { message, now, timezone, onSelect } = props;
  const { id, name, topic, body, readAt, createdAt } = message;

  const onRowClickHandler = useCallback(() => onSelect(id), [onSelect, id]);

  return (
    <tr onClick={onRowClickHandler}>
      <td className={cn(readAt === null && "font-semibold")}>{name}</td>
      <td>
        <Tag>{topic}</Tag>
      </td>
      <td className={cn("max-w-0 truncate", readAt === null ? "font-semibold" : "text-[color:var(--color-muted)]")}>
        {getMessagePreview(body)}
      </td>
      <td className="whitespace-nowrap">{formatRelative(createdAt, { now, timezone })}</td>
      <td className="w-6 text-[color:var(--color-muted)]">
        <ChevronRight size={CHEVRON_SIZE} />
      </td>
    </tr>
  );
};
