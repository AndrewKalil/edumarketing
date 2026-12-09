import type { ImageFields } from "~types";

// A division leader as the About page shows them. The photo is the division's override when set.
export interface LeadershipPerson extends ImageFields {
  id: string;
  honorific: string | null;
  fullName: string;
  // The division's leader title, e.g. "Senior master".
  title: string | null;
}

export interface StaffCardProps {
  person: LeadershipPerson;
}
