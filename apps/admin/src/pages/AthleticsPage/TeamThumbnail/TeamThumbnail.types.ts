import type { TeamThumbnailSize } from "./TeamThumbnail.constants";

export interface TeamThumbnailProps {
  imageMediaId: string | null;
  size: TeamThumbnailSize;
}
