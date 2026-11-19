import { useCallback, useEffect, useRef } from "react";
import { ChangeOp } from "@edumarketing/domain";

import { useDraftStatus } from "~providers";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";
import { slugify } from "~utils";

import { SLUG_COLLISION_SUFFIX, TEMP_SLUG_PATTERN } from "./AnnouncementCard.constants";
import type { UseAnnouncementSlugOptions } from "./AnnouncementCard.types";

// The address follows the title until someone edits it by hand; "Reset from title" re-links it.
export const useAnnouncementSlug = (options: UseAnnouncementSlugOptions) => {
  const { announcement, otherSlugs } = options;
  const { id, title, slug } = announcement;
  const { enqueue } = useDraftStatus();
  const previousTitleRef = useRef(title);

  const recordSlug = useCallback(
    (value: string) =>
      enqueue({
        changes: [{ op: ChangeOp.Update, tableName: ANNOUNCEMENTS_TABLE, rowId: id, field: AnnouncementField.Slug, value }],
      }),
    [enqueue, id],
  );

  useEffect(() => {
    const previousTitle = previousTitleRef.current;
    previousTitleRef.current = title;
    if (previousTitle === title) return;
    const wasAutomatic = slug === slugify(previousTitle) || TEMP_SLUG_PATTERN.test(slug);
    const suggestion = slugify(title);
    if (wasAutomatic && suggestion !== "" && suggestion !== slug) recordSlug(suggestion);
  }, [title, slug, recordSlug]);

  const onResetSlugHandler = useCallback(() => recordSlug(slugify(title)), [recordSlug, title]);

  const isSlugTaken = slug !== "" && otherSlugs.includes(slug);
  return { isSlugTaken, suggestedSlug: `${slug}${SLUG_COLLISION_SUFFIX}`, onResetSlugHandler };
};
