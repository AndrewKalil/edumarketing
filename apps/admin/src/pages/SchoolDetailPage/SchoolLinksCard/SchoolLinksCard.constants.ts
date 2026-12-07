import { SchoolRoutePath } from "~constants";

export const SCHOOL_LINKS_COPY = {
  title: "Inside the school",
  description: "Brand colours, the crest and content are edited by the school's own admins. You can open them as a platform admin.",
};

export const SCHOOL_LINKS = [
  { path: SchoolRoutePath.Dashboard, label: "Dashboard" },
  { path: SchoolRoutePath.Settings, label: "Settings: brand colours and crest" },
  { path: SchoolRoutePath.Users, label: "Users: resend an invitation" },
  { path: SchoolRoutePath.Activity, label: "Activity" },
];

export const SCHOOL_LINKS_ARROW_SIZE = 14;
