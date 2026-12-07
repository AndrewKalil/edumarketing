import { MESSAGE_RETENTION_MONTHS, MessageFilter } from "~services";

export const MESSAGES_PARAMS = {
  filter: "filter",
  open: "open",
} as const;

export const DEFAULT_MESSAGE_FILTER = MessageFilter.Unhandled;

export const MESSAGE_PREVIEW_MAX_LENGTH = 90;

export const MESSAGE_FILTER_LABELS: Record<MessageFilter, string> = {
  [MessageFilter.Unhandled]: "Unhandled",
  [MessageFilter.Handled]: "Handled",
  [MessageFilter.All]: "All",
};

export const MESSAGES_PAGE_COPY = {
  title: "Messages",
  loading: "Loading messages",
  loadFailed: "We couldn't load your messages.",
  emptyTitle: "No messages yet",
  emptyBody: "Messages from the website's contact form will appear here.",
  emptyFiltered: "Nothing here. Try another filter.",
  retentionNote: `Messages are deleted automatically after ${MESSAGE_RETENTION_MONTHS} months to protect privacy.`,
  filterLabel: "Show messages",
  columns: {
    from: "From",
    topic: "Topic",
    message: "Message",
    received: "Received",
  },
  panel: {
    email: "Email",
    phone: "Phone",
    topic: "Topic",
    received: "Received",
    replyByEmail: "Reply by email",
    markHandled: "Mark as handled",
    markUnhandled: "Mark as unhandled",
    handledNote: "Handled",
    notEmailedNote: "The office inbox email for this message did not send. It is only here.",
    open: "Open",
  },
  markedHandled: "Marked as handled",
  markedUnhandled: "Marked as unhandled",
} as const;

export const MESSAGE_PANEL_SIZE = 520;
