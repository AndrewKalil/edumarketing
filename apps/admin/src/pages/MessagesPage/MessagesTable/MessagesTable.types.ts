import type { Message } from "~services";

export interface MessagesTableProps {
  messages: Message[];
  now: Date;
  timezone: string;
  onSelect: (messageId: string) => void;
}
