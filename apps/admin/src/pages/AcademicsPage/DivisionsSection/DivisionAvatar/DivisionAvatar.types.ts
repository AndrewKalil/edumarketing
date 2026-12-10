import type { DivisionAvatarSize } from "./DivisionAvatar.constants";

export interface DivisionAvatarProps {
  // The leader's name, for the initials; null when the division has no leader.
  name: string | null;
  // The leader's photo (the chart is a leadership board); the division's own photo is not used here.
  imageMediaId: string | null;
  size: DivisionAvatarSize;
}
