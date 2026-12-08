export enum DivisionAvatarSize {
  Card = "card",
  Row = "row",
  Preview = "preview",
}

export const DIVISION_AVATAR_SIZE_CLASSES: Record<DivisionAvatarSize, string> = {
  [DivisionAvatarSize.Card]: "h-12 w-12 rounded-full text-base",
  [DivisionAvatarSize.Row]: "h-10 w-10 rounded-full text-sm",
  [DivisionAvatarSize.Preview]: "h-full w-full text-3xl",
};
