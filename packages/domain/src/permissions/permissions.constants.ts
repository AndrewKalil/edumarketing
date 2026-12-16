import { DocumentType, SectionKey } from "../enums";
import { NavigationGroup, NavigationScreen } from "./permissions.types";
import type { NavigationItem } from "./permissions.types";

export const SECTION_KEYS: SectionKey[] = Object.values(SectionKey);

// Design system §9.5: a section editor with exactly these sections gets the coach dashboard.
export const COACH_SECTIONS: SectionKey[] = [SectionKey.Athletics, SectionKey.Events];

// Design system §7.3: fewer items than this renders one flat list with no group labels.
export const FLAT_NAVIGATION_THRESHOLD = 4;

export const NAVIGATION_GROUP_LABELS: Record<NavigationGroup, string> = {
  [NavigationGroup.Overview]: "Overview",
  [NavigationGroup.News]: "News & dates",
  [NavigationGroup.Families]: "Families",
  [NavigationGroup.School]: "School",
  [NavigationGroup.Manage]: "Manage",
  [NavigationGroup.Platform]: "Platform",
};

// Order is the order shown in the sidebar (design system §7.1).
export const NAVIGATION_ITEMS: NavigationItem[] = [
  { key: NavigationScreen.Dashboard, label: "Dashboard", group: NavigationGroup.Overview },
  { key: SectionKey.Announcements, label: "Announcements", group: NavigationGroup.News },
  { key: SectionKey.Events, label: "Events", group: NavigationGroup.News },
  { key: SectionKey.Terms, label: "Term dates", group: NavigationGroup.News },
  { key: SectionKey.Lunch, label: "Lunch menus", group: NavigationGroup.Families },
  { key: SectionKey.Documents, label: "Documents", group: NavigationGroup.Families },
  { key: SectionKey.Uniforms, label: "Uniforms", group: NavigationGroup.Families },
  { key: SectionKey.People, label: "People", group: NavigationGroup.School },
  { key: SectionKey.Athletics, label: "Athletics", group: NavigationGroup.School },
  { key: SectionKey.Admissions, label: "Admissions", group: NavigationGroup.School },
  { key: SectionKey.Academics, label: "Academics", group: NavigationGroup.School },
  { key: SectionKey.About, label: "About", group: NavigationGroup.School },
  { key: SectionKey.Gallery, label: "Gallery", group: NavigationGroup.School },
  { key: NavigationScreen.Messages, label: "Messages", group: NavigationGroup.Manage },
  { key: NavigationScreen.Users, label: "Users", group: NavigationGroup.Manage },
  { key: NavigationScreen.Settings, label: "Settings", group: NavigationGroup.Manage },
  { key: NavigationScreen.Activity, label: "Activity", group: NavigationGroup.Manage },
  { key: NavigationScreen.Help, label: "Help", group: NavigationGroup.Manage },
  { key: NavigationScreen.PlatformSchools, label: "Schools", group: NavigationGroup.Platform },
];

// Mirror of the document_type_sections table (backend migration 20260101000500_media.sql).
export const DOCUMENT_TYPE_SECTIONS: Record<DocumentType, SectionKey> = {
  [DocumentType.LunchMenu]: SectionKey.Lunch,
  [DocumentType.AthleticsForm]: SectionKey.Athletics,
  [DocumentType.UniformGuide]: SectionKey.Uniforms,
  [DocumentType.ApplicationForm]: SectionKey.Admissions,
  [DocumentType.Calendar]: SectionKey.Events,
  [DocumentType.AnnouncementAttachment]: SectionKey.Announcements,
  [DocumentType.MedicalForm]: SectionKey.Documents,
  [DocumentType.PermissionForm]: SectionKey.Documents,
  [DocumentType.Handbook]: SectionKey.Documents,
  [DocumentType.Other]: SectionKey.Documents,
};
