import type { Announcement } from "~services";

export enum PostPreviewView {
  Feed = "feed",
  Hero = "hero",
}

export interface PostPreviewProps {
  announcement: Announcement;
}
