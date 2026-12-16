import type { ActivityFilters, ActivitySection } from "~services";

import {
  ACTIVITY_PAGE_COPY,
  ACTIVITY_PUBLISH_ACTION,
  ACTIVITY_SINGLETON_LABELS,
  ACTIVITY_VERBS,
  SINGLE_CHANGE_PATTERN,
  SINGLE_CHANGE_TEXT,
} from "./ActivityPage.constants";
import type { BuildActivitySentenceOptions } from "./ActivityPage.types";

const lowerFirst = (text: string): string => text.charAt(0).toLowerCase() + text.slice(1);

// "Maria published 5 changes (version 12)" or "Maria updated "Sports day" in Events". The time is shown beside it.
export const buildActivitySentence = (options: BuildActivitySentenceOptions): string => {
  const { entry, actorNames, titles, sectionLabels } = options;
  const { userId, action, summary, tableName, rowId, section } = entry;
  // No user = the system acted (seed, migrations); a user whose profile cannot be read is "Someone".
  const person = userId ? (actorNames[userId] ?? ACTIVITY_PAGE_COPY.someone) : ACTIVITY_PAGE_COPY.system;

  if (action === ACTIVITY_PUBLISH_ACTION && summary) return `${person} ${lowerFirst(summary).replace(SINGLE_CHANGE_PATTERN, SINGLE_CHANGE_TEXT)}`;

  const verb = ACTIVITY_VERBS[action];
  const singletonLabel = ACTIVITY_SINGLETON_LABELS[tableName];
  if (singletonLabel) return `${person} ${verb} ${singletonLabel}`;

  const title = rowId ? titles[`${tableName}:${rowId}`] : undefined;
  const subject = title ? `“${title}”` : ACTIVITY_PAGE_COPY.anItem;
  const place = section ? ` in ${sectionLabels[section] ?? section}` : "";
  return `${person} ${verb} ${subject}${place}`;
};

export const hasActivityFilters = (filters: ActivityFilters): boolean =>
  filters.section !== null || filters.userId !== null || filters.fromDate !== null || filters.toDate !== null;

export const isActivitySection = (value: string | null, sections: ActivitySection[]): value is ActivitySection =>
  sections.some((section) => section === value);
