export enum TeamThumbnailSize {
  Row = "row",
  Preview = "preview",
}

export const TEAM_THUMBNAIL_SIZE_CLASSES: Record<TeamThumbnailSize, string> = {
  [TeamThumbnailSize.Row]: "w-28",
  [TeamThumbnailSize.Preview]: "w-full",
};
