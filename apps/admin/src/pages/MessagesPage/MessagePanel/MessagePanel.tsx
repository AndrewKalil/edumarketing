import { useCallback } from "react";
import { formatShortDate } from "@edumarketing/domain";
import { Button, Drawer, Tag } from "antd";
import { Check, Mail, Undo2 } from "lucide-react";

import { MESSAGE_PANEL_SIZE, MESSAGES_PAGE_COPY } from "../MessagesPage.constants";
import { buildReplyMailto } from "../MessagesPage.utils";
import type { MessagePanelProps } from "./MessagePanel.types";

const ICON_SIZE = 15;
const { panel } = MESSAGES_PAGE_COPY;

// One message in full. Text is shown as plain text with its line breaks kept; links are not clickable.
export const MessagePanel = (props: MessagePanelProps) => {
  const { message, schoolName, timezone, isBusy, onClose, onMarkHandled, onMarkUnhandled } = props;

  const onToggleHandledHandler = useCallback(() => {
    if (!message) return;
    if (message.readAt === null) onMarkHandled(message.id);
    else onMarkUnhandled(message.id);
  }, [message, onMarkHandled, onMarkUnhandled]);

  return (
    <Drawer open={message !== null} onClose={onClose} size={MESSAGE_PANEL_SIZE} title={message?.name ?? ""} destroyOnHidden>
      {message && (
        <div className="flex flex-col gap-6">
          <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 text-sm">
            <dt className="text-[color:var(--color-muted)]">{panel.email}</dt>
            <dd className="m-0 break-words">{message.email}</dd>
            {message.phone && (
              <>
                <dt className="text-[color:var(--color-muted)]">{panel.phone}</dt>
                <dd className="m-0 break-words">{message.phone}</dd>
              </>
            )}
            <dt className="text-[color:var(--color-muted)]">{panel.topic}</dt>
            <dd className="m-0">
              <Tag>{message.topic}</Tag>
            </dd>
            <dt className="text-[color:var(--color-muted)]">{panel.received}</dt>
            <dd className="m-0">{formatShortDate(message.createdAt, timezone)}</dd>
          </dl>
          <p className="m-0 whitespace-pre-wrap break-words text-[color:var(--color-ink)]">{message.body}</p>
          {!message.wasEmailed && (
            <p className="m-0 text-sm text-[color:var(--color-muted)]">{panel.notEmailedNote}</p>
          )}
          <div className="flex flex-wrap gap-3">
            <Button type="primary" icon={<Mail size={ICON_SIZE} />} href={buildReplyMailto({ message, schoolName })}>
              {panel.replyByEmail}
            </Button>
            <Button
              icon={message.readAt === null ? <Check size={ICON_SIZE} /> : <Undo2 size={ICON_SIZE} />}
              loading={isBusy}
              onClick={onToggleHandledHandler}
            >
              {message.readAt === null ? panel.markHandled : panel.markUnhandled}
            </Button>
          </div>
        </div>
      )}
    </Drawer>
  );
};
