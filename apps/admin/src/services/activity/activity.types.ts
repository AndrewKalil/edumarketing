import type { Database } from "@edumarketing/backend/types";

export type ActivityAction = Database["public"]["Enums"]["activity_action"];

export interface ActivityEntry {
  id: number;
  userId: string | null;
  section: Database["public"]["Enums"]["section_key"] | null;
  action: ActivityAction;
  summary: string | null;
  createdAt: string;
}
