import type { MemberRole } from "~services";

export enum UserMenuKey {
  Profile = "profile",
  SignOut = "sign-out",
}

export const MEMBER_ROLE_LABELS: Record<MemberRole, string> = {
  school_admin: "School admin",
  editor: "Editor",
  section_editor: "Section editor",
};

export const PLATFORM_ADMIN_LABEL = "Platform admin";
export const USER_MENU_COPY = {
  profile: "Your profile",
  signOut: "Sign out",
} as const;
export const MAX_INITIALS = 2;
