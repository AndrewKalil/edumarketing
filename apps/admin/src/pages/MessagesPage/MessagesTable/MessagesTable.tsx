import { MessageRow } from "../MessageRow";
import { MESSAGES_PAGE_COPY } from "../MessagesPage.constants";
import type { MessagesTableProps } from "./MessagesTable.types";

export const MessagesTable = (props: MessagesTableProps) => {
  const { messages, now, timezone, onSelect } = props;
  const { columns } = MESSAGES_PAGE_COPY;

  return (
    <table className="admin-table admin-table--clickable">
      <thead>
        <tr>
          <th scope="col">{columns.from}</th>
          <th scope="col">{columns.topic}</th>
          <th scope="col">{columns.message}</th>
          <th scope="col">{columns.received}</th>
          <th scope="col" aria-label={MESSAGES_PAGE_COPY.panel.open} />
        </tr>
      </thead>
      <tbody>
        {messages.map((message) => (
          <MessageRow key={message.id} message={message} now={now} timezone={timezone} onSelect={onSelect} />
        ))}
      </tbody>
    </table>
  );
};
