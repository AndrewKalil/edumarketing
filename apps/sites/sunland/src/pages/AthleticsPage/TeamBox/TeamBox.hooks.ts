import { useEffect, useRef } from "react";
import { getTeamAnchorId } from "@edumarketing/domain";

import type { UseTeamBoxOptions } from "./TeamBox.types";

export const useTeamBox = (options: UseTeamBoxOptions) => {
  const { teamId, isTargeted, hasPhoto } = options;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scrolling is the router's job; focusing only tells keyboard and screen-reader users where they are.
    if (isTargeted) ref.current?.focus({ preventScroll: true });
  }, [isTargeted]);

  const focusIndex = hasPhoto ? 0 : undefined;
  return { ref, anchorId: getTeamAnchorId(teamId), tabIndex: isTargeted ? -1 : focusIndex };
};
