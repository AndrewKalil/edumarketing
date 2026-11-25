import type { PersonAvatarSize } from "./PersonAvatar.constants";

export interface PersonAvatarProps {
  // Used for the initials tile.
  name: string;
  imageMediaId: string | null;
  size: PersonAvatarSize;
}
