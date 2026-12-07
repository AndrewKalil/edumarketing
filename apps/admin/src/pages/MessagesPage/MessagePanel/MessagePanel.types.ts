import type { Message } from "~services";

export interface MessagePanelProps {
  message: Message | null;
  schoolName: string;
  timezone: string;
  isBusy: boolean;
  onClose: () => void;
  onMarkHandled: (messageId: string) => void;
  onMarkUnhandled: (messageId: string) => void;
}
