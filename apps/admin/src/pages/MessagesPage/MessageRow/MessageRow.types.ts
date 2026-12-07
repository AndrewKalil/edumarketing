import type { Message } from "~services";

export interface MessageRowProps {
  message: Message;
  now: Date;
  timezone: string;
  onSelect: (messageId: string) => void;
}
