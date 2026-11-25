export enum PersonAvatarSize {
  Row = "row",
  Preview = "preview",
}

export const PERSON_AVATAR_SIZE_CLASSES: Record<PersonAvatarSize, string> = {
  [PersonAvatarSize.Row]: "w-11 text-sm",
  [PersonAvatarSize.Preview]: "w-full text-3xl",
};
