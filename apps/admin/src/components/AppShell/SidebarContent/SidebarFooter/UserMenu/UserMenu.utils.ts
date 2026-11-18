import { MAX_INITIALS } from "./UserMenu.constants";

// "Kay Brown" -> "KB"; "kay@school.org" -> "K".
export const getInitials = (displayName: string): string =>
  displayName
    .split(/[\s@._-]+/)
    .filter(Boolean)
    .slice(0, MAX_INITIALS)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
