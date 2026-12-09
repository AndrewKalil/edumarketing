import type { Announcement } from "~services";
import type { Band } from "~utils";

export interface WelcomeSectionProps {
  announcement: Announcement;
  band?: Band;
}
