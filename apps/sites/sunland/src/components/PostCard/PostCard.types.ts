import type { Announcement } from "~services";

export interface PostCardProps {
  announcement: Announcement;
  // On the detail page the headline is plain text, not a link.
  isDetail?: boolean;
}
