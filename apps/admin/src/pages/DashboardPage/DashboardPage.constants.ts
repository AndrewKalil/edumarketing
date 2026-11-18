import { SectionKey } from "@edumarketing/domain";

export const DASHBOARD_TITLE = "Dashboard";

// Shortcuts offered on the dashboard, filtered to what the person may edit.
export const QUICK_ACTION_SECTIONS: SectionKey[] = [
  SectionKey.Announcements,
  SectionKey.Events,
  SectionKey.Lunch,
  SectionKey.Documents,
];
