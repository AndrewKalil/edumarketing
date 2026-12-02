import type { Person } from "~services";
import type { Band } from "~utils";

export interface LeadershipStripProps {
  students: Person[];
  band?: Band;
}
