import type { DivisionAvatarSize } from "./DivisionAvatar.constants";

export interface DivisionAvatarProps {
  // The leader's name, for the initials; null when the division has no leader.
  name: string | null;
  // The override photo, else the leader's.
  imageMediaId: string | null;
  size: DivisionAvatarSize;
}
