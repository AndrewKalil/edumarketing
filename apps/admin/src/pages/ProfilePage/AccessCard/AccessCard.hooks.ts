import { useMembership } from "~providers";
import { ROLE_LABELS, SECTION_LABELS } from "~services";

import { ACCESS_CARD_COPY } from "./AccessCard.constants";

export const useAccessCard = () => {
  const { membership } = useMembership();
  const { role, sections } = membership;

  const isAllSections = role === "school_admin" || role === "editor" || role === null;
  const roleLabel = role ? ROLE_LABELS[role] : ACCESS_CARD_COPY.platformAdmin;
  const sectionLabels = sections.map((section) => SECTION_LABELS[section]);

  return { roleLabel, sectionLabels, isAllSections };
};
