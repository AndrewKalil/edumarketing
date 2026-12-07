import { executeQuery } from "@kalortech/shared-logic";

import { supabase } from "~integrations/supabase";

import {
  MARK_MESSAGE_READ_RPC,
  MARK_MESSAGE_UNREAD_RPC,
  MESSAGES_LIST_LIMIT,
  MESSAGES_TABLE,
} from "./messages.constants";
import { MessageFilter } from "./messages.types";
import type { Message } from "./messages.types";

// Newest first. "Unread first" is applied by the page so the order is the same for every filter.
export const getMessages = (options: { schoolId: string; filter: MessageFilter }): Promise<Message[]> => {
  const { schoolId, filter } = options;
  const query = supabase.from(MESSAGES_TABLE).select("*").eq("school_id", schoolId);
  const filtered =
    filter === MessageFilter.Unhandled
      ? query.is("read_at", null)
      : filter === MessageFilter.Handled
        ? query.not("read_at", "is", null)
        : query;
  return executeQuery<Message[]>(filtered.order("created_at", { ascending: false }).limit(MESSAGES_LIST_LIMIT));
};

export const getUnreadMessageCount = async (schoolId: string): Promise<number> => {
  const { count, error } = await supabase
    .from(MESSAGES_TABLE)
    .select("id", { count: "exact", head: true })
    .eq("school_id", schoolId)
    .is("read_at", null);
  if (error) throw new Error(error.message);
  return count ?? 0;
};

// Messages are operational data, not drafts: these apply at once.
export const markMessageHandled = async (messageId: string): Promise<void> => {
  const { error } = await supabase.rpc(MARK_MESSAGE_READ_RPC, { p_id: messageId });
  if (error) throw new Error(error.message);
};

export const markMessageUnhandled = async (messageId: string): Promise<void> => {
  const { error } = await supabase.rpc(MARK_MESSAGE_UNREAD_RPC, { p_id: messageId });
  if (error) throw new Error(error.message);
};
