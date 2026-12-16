import { useMembership } from "~providers";
import { ROLE_LABELS, SECTION_LABELS } from "~services";

import { MEMBER_ACCESS_COPY } from "./useMemberAccess.constants";

// The signed-in person's role and sections, in words.
export const useMemberAccess = () => {
  const { membership } = useMembership();
  const { role, sections } = membership;

  const isAllSections = role === "school_admin" || role === "editor" || role === null;
  const roleLabel = role ? ROLE_LABELS[role] : MEMBER_ACCESS_COPY.platformAdmin;
  const sectionLabels = sections.map((section) => SECTION_LABELS[section]);

  return { roleLabel, sectionLabels, isAllSections };
};
