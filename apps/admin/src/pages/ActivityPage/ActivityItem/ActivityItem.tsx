import { formatRelative } from "@edumarketing/domain";

import { SECTION_LABELS } from "~services";

import { buildActivitySentence } from "../ActivityPage.utils";
import type { ActivityItemProps } from "./ActivityItem.types";

// One line: who did what, and when.
export const ActivityItem = (props: ActivityItemProps) => {
  const { entry, actorNames, titles, now, timezone } = props;

  return (
    <li className="flex items-start justify-between gap-3 border-b border-[color:var(--color-row-line)] py-3 last:border-0">
      <span className="text-sm text-[color:var(--color-ink)]">
        {buildActivitySentence({ entry, actorNames, titles, sectionLabels: SECTION_LABELS })}
      </span>
      <time dateTime={entry.createdAt} className="shrink-0 text-sm text-[color:var(--color-muted)]">
        {formatRelative(entry.createdAt, { now, timezone })}
      </time>
    </li>
  );
};
