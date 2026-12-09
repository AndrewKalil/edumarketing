import type { Announcement } from "~services";

export enum PostPreviewView {
  Feed = "feed",
  Hero = "hero",
  Welcome = "welcome",
}

export interface PostPreviewProps {
  announcement: Announcement;
}
