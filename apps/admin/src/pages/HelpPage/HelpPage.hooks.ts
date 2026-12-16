import { useCallback, useMemo, useState } from "react";
import type { ChangeEvent } from "react";

import { useMembership } from "~providers";

import { HELP_GUIDES } from "./guides";
import { filterGuides, groupGuidesByTopic, isGuideVisible } from "./HelpPage.utils";

export const useHelpPage = () => {
  const { membership } = useMembership();
  const [query, setQuery] = useState("");

  const visibleGuides = useMemo(
    () => HELP_GUIDES.filter((guide) => isGuideVisible(membership, guide)),
    [membership],
  );
  const groups = useMemo(() => groupGuidesByTopic(filterGuides(visibleGuides, query)), [visibleGuides, query]);

  const onQueryChangeHandler = useCallback((event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value);
  }, []);

  return { query, groups, onQueryChangeHandler };
};
