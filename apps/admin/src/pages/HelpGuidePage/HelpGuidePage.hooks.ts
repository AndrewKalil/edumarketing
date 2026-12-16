import { useMemo } from "react";
import { useParams } from "react-router-dom";

import { HELP_GUIDE_ID_PARAM } from "~constants";
import { HELP_GUIDES, isGuideVisible } from "~pages/HelpPage";
import { useMembership } from "~providers";

// A guide outside the person's role is treated the same as one that does not exist.
export const useHelpGuidePage = () => {
  const { [HELP_GUIDE_ID_PARAM]: guideId } = useParams();
  const { membership } = useMembership();

  const visibleGuides = useMemo(
    () => HELP_GUIDES.filter((guide) => isGuideVisible(membership, guide)),
    [membership],
  );
  const guide = visibleGuides.find((candidate) => candidate.id === guideId);
  const related = visibleGuides.filter((candidate) => guide?.related?.includes(candidate.id));

  return { guide, related };
};
