import type { Person } from "~services";
import type { Band } from "~utils";

export interface WelcomeSectionProps {
  principal: Person;
  band?: Band;
}
