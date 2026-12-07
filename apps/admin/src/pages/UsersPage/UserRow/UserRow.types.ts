import type { SchoolUser } from "~services";

export interface UserRowProps {
  user: SchoolUser;
  now: Date;
  timezone: string;
  onSelect: (user: SchoolUser) => void;
}
