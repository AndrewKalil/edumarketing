import type { SchoolUser } from "~services";

export interface UsersTableProps {
  users: SchoolUser[];
  now: Date;
  timezone: string;
  onSelect: (user: SchoolUser) => void;
}
