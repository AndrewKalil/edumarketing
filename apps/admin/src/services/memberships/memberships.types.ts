import type { Database } from "@edumarketing/backend/types";

import type { SchoolSummary } from "~services";

export type MemberRole = Database["public"]["Enums"]["member_role"];
export type SectionKey = Database["public"]["Enums"]["section_key"];

// Shape consumed by the permission map (packages/domain, once it lands).
// `role` is null for a platform admin who is not a member of the school.
export interface Membership {
  role: MemberRole | null;
  sections: SectionKey[];
  isActive: boolean;
  isPlatformAdmin: boolean;
}

export interface MembershipRow {
  id: string;
  role: MemberRole;
  isActive: boolean;
  // Null when RLS hides the school (e.g. a deactivated membership).
  schools: SchoolSummary | null;
  memberSections: { section: SectionKey }[];
}

export interface SchoolAccess {
  school: SchoolSummary;
  membership: Membership;
}

export interface MyAccess {
  schoolAccesses: SchoolAccess[];
  isPlatformAdmin: boolean;
  // The user has memberships, but every one of them is turned off.
  hasDeactivatedMembership: boolean;
}

export interface BuildMyAccessParams {
  rows: MembershipRow[];
  isPlatformAdmin: boolean;
  allSchools: SchoolSummary[];
}
