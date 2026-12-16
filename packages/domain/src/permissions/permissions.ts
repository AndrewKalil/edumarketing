import { MemberRole, SectionKey } from "../enums";
import {
  DOCUMENT_TYPE_SECTIONS,
  COACH_SECTIONS,
  FLAT_NAVIGATION_THRESHOLD,
  NAVIGATION_ITEMS,
  SECTION_KEYS,
} from "./permissions.constants";
import { Capability, DashboardVariant, NavigationScreen } from "./permissions.types";
import { groupNavigationItems, hasRole, isSectionEditor } from "./permissions.utils";
import type { DocumentType } from "../enums";
import type {
  CapabilityRequest,
  LandingTarget,
  Membership,
  Navigation,
  NavigationItem,
  ScreenSection,
} from "./permissions.types";

const isScreenSection = (section: SectionKey): section is ScreenSection => section !== SectionKey.Pages;

const hasSchoolAdminPower = (membership: Membership): boolean =>
  membership.isActive && (membership.isPlatformAdmin || hasRole(membership, MemberRole.SchoolAdmin));

export const canEditSection = (membership: Membership, section: SectionKey): boolean => {
  if (!membership.isActive) return false;
  if (membership.isPlatformAdmin) return true;
  if (membership.role === null) return false;
  if (isSectionEditor(membership)) return membership.sections.includes(section);
  return hasRole(membership, MemberRole.SchoolAdmin) || hasRole(membership, MemberRole.Editor);
};

export const canEditDocumentType = (membership: Membership, type: DocumentType): boolean =>
  canEditSection(membership, SectionKey.Documents) ||
  canEditSection(membership, DOCUMENT_TYPE_SECTIONS[type]);

export const canPublish = (membership: Membership): boolean => hasSchoolAdminPower(membership);
export const canManageUsers = (membership: Membership): boolean => hasSchoolAdminPower(membership);
export const canManageSettings = (membership: Membership): boolean => hasSchoolAdminPower(membership);
export const canTakeOverLock = (membership: Membership): boolean => hasSchoolAdminPower(membership);

// Editors and section editors may archive; only admins delete for good.
export const canDelete = (membership: Membership): boolean => hasSchoolAdminPower(membership);

export const canSeeMessages = (membership: Membership): boolean =>
  membership.isActive && (membership.isPlatformAdmin || hasRole(membership, MemberRole.SchoolAdmin) || hasRole(membership, MemberRole.Editor));

export const canManagePlatform = (membership: Membership): boolean =>
  membership.isActive && membership.isPlatformAdmin;

export const canPerform = (membership: Membership, request: CapabilityRequest): boolean => {
  const { capability, section } = request;
  switch (capability) {
    case Capability.EditSection:
      return section !== undefined && canEditSection(membership, section);
    case Capability.PublishDraft:
      return canPublish(membership);
    case Capability.DeleteContent:
      return canDelete(membership);
    case Capability.ManageUsers:
      return canManageUsers(membership);
    case Capability.ManageSettings:
      return canManageSettings(membership);
    case Capability.SeeMessages:
      return canSeeMessages(membership);
    case Capability.TakeOverLock:
      return canTakeOverLock(membership);
    case Capability.ManagePlatform:
      return canManagePlatform(membership);
    default: {
      const unreachable: never = capability;
      throw new Error(`Unhandled capability: ${String(unreachable)}`);
    }
  }
};

export const getAllowedSections = (membership: Membership): SectionKey[] =>
  SECTION_KEYS.filter((section) => canEditSection(membership, section));

const isNavigationItemVisible = (membership: Membership, item: NavigationItem): boolean => {
  if (!membership.isActive) return false;
  switch (item.key) {
    // Section editors work from their own sections: no dashboard entry (design system §9.5).
    case NavigationScreen.Dashboard:
      return !isSectionEditor(membership);
    case NavigationScreen.Activity:
    case NavigationScreen.Help:
      return true;
    case NavigationScreen.Messages:
      return canSeeMessages(membership);
    case NavigationScreen.Users:
      return canManageUsers(membership);
    case NavigationScreen.Settings:
      return canManageSettings(membership);
    case NavigationScreen.PlatformSchools:
      return canManagePlatform(membership);
    case NavigationScreen.Profile:
      return false;
    default:
      return canEditSection(membership, item.key);
  }
};

export const getNavigation = (membership: Membership): Navigation => {
  const visibleItems = NAVIGATION_ITEMS.filter((item) => isNavigationItemVisible(membership, item));
  const isFlat = visibleItems.length < FLAT_NAVIGATION_THRESHOLD;
  return { groups: groupNavigationItems(visibleItems, isFlat), isFlat };
};

// One assigned section lands straight on it; everyone else lands on the dashboard (design system §9.5).
export const getLandingRoute = (membership: Membership): LandingTarget => {
  const [onlySection, ...otherSections] = getAllowedSections(membership).filter(isScreenSection);
  if (onlySection !== undefined && otherSections.length === 0) return onlySection;
  return NavigationScreen.Dashboard;
};

// Which dashboard a person gets. Platform admins get the school-admin one (plus the platform card, which the app adds).
// Coach = exactly athletics + events. One-section editors never reach a dashboard (getLandingRoute), so they fall in tiles.
export const getDashboardVariant = (membership: Membership): DashboardVariant => {
  if (!isSectionEditor(membership)) {
    return hasSchoolAdminPower(membership) ? DashboardVariant.SchoolAdmin : DashboardVariant.Editor;
  }
  const sections = getAllowedSections(membership);
  const isCoach =
    sections.length === COACH_SECTIONS.length && COACH_SECTIONS.every((section) => sections.includes(section));
  return isCoach ? DashboardVariant.Coach : DashboardVariant.SectionTiles;
};
