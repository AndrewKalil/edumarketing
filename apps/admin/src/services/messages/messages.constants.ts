export const MESSAGES_TABLE = "messages";
export const MARK_MESSAGE_READ_RPC = "mark_message_read";
export const MARK_MESSAGE_UNREAD_RPC = "mark_message_unread";

// Mirror of message_retention_months() in backend migration 20260101006400_messages.sql.
export const MESSAGE_RETENTION_MONTHS = 12;
export const MESSAGES_LIST_LIMIT = 500;

export const MESSAGES_QUERY_KEYS = {
  all: ["messages"],
  list: (schoolId: string | undefined, filter: string) => ["messages", "list", schoolId, filter],
  unreadCount: (schoolId: string | undefined) => ["messages", "unreadCount", schoolId],
};
