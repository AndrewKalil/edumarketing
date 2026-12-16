import type { MemberRole, SectionKey } from "../enums";

// Role and section values use the DB literal types so rows from the database fit without casts.
export interface Membership {
  // Null for a platform admin who is not a member of the school.
  role: `${MemberRole}` | null;
  sections: `${SectionKey}`[];
  isActive: boolean;
  isPlatformAdmin: boolean;
}

export enum NavigationScreen {
  Dashboard = "dashboard",
  Messages = "messages",
  Activity = "activity",
  Profile = "profile",
  Settings = "settings",
  Users = "users",
  PlatformSchools = "platform-schools",
  Help = "help",
}

export enum NavigationGroup {
  Overview = "overview",
  News = "news",
  Families = "families",
  School = "school",
  Manage = "manage",
  Platform = "platform",
}

export enum Capability {
  EditSection = "edit-section",
  PublishDraft = "publish-draft",
  DeleteContent = "delete-content",
  ManageUsers = "manage-users",
  ManageSettings = "manage-settings",
  SeeMessages = "see-messages",
  TakeOverLock = "take-over-lock",
  ManagePlatform = "manage-platform",
}

export interface CapabilityRequest {
  capability: Capability;
  // Required for Capability.EditSection.
  section?: SectionKey;
}

// SectionKey.Pages has no screen: it stays in the enum because the school_years policies use it.
export type ScreenSection = Exclude<SectionKey, SectionKey.Pages>;

export type NavigationKey = ScreenSection | NavigationScreen;

export interface NavigationItem {
  key: NavigationKey;
  label: string;
  group: NavigationGroup;
}

export interface NavigationGroupView {
  group: NavigationGroup;
  label: string;
  items: NavigationItem[];
}

export interface Navigation {
  groups: NavigationGroupView[];
  // True when the user has too few items for group labels to help.
  isFlat: boolean;
}

export type LandingTarget = ScreenSection | NavigationScreen.Dashboard;

export enum DashboardVariant {
  SchoolAdmin = "school-admin",
  Editor = "editor",
  Coach = "coach",
  SectionTiles = "section-tiles",
}
