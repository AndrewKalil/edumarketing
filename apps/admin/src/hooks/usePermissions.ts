import { useMemo } from "react";
import {
  canDelete,
  canEditSection,
  canManagePlatform,
  canManageSettings,
  canManageUsers,
  canPerform,
  canPublish,
  canSeeMessages,
  canTakeOverLock,
} from "@edumarketing/domain";
import type { Capability, SectionKey } from "@edumarketing/domain";

import { useMembership } from "~providers";

// Thin wrappers over the domain permission map. The database enforces; this only decides what to render.
export const usePermissions = () => {
  const { membership } = useMembership();

  const can = useMemo(
    () => ({
      editSection: (section: SectionKey) => canEditSection(membership, section),
      publish: () => canPublish(membership),
      manageUsers: () => canManageUsers(membership),
      manageSettings: () => canManageSettings(membership),
      deleteContent: () => canDelete(membership),
      seeMessages: () => canSeeMessages(membership),
      takeOverLock: () => canTakeOverLock(membership),
      managePlatform: () => canManagePlatform(membership),
      perform: (capability: Capability, section?: SectionKey) =>
        canPerform(membership, { capability, section }),
    }),
    [membership],
  );

  return { membership, can };
};
