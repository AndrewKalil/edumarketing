import type { Media, UniformGroup, UniformOption } from "~services";

import { UNIFORM_GROUP_CARD_COPY, UNIFORM_NEW_LABEL } from "./UniformsPage.constants";
import type {
  NormalizeUniformGroupInput,
  NormalizeUniformOptionInput,
  SortOrdered,
  UniformOptionIssueCounts,
} from "./UniformsPage.types";

// A row created in my draft only carries the fields I set. Fill the rest with what the database would default.
export const normalizeUniformGroup = (row: NormalizeUniformGroupInput): UniformGroup => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  label: row.label ?? UNIFORM_NEW_LABEL,
  rulesMd: row.rulesMd ?? null,
  sortOrder: row.sortOrder ?? 0,
  archivedAt: row.archivedAt ?? null,
});

export const normalizeUniformOption = (row: NormalizeUniformOptionInput): UniformOption => ({
  id: row.id,
  schoolId: row.schoolId ?? "",
  groupId: row.groupId ?? "",
  caption: row.caption ?? "",
  imageMediaId: row.imageMediaId ?? null,
  sortOrder: row.sortOrder ?? 0,
});

export const bySortOrder = (first: SortOrdered, second: SortOrdered): number => first.sortOrder - second.sortOrder;

// Unique per row, so the labels of one card never point at another card's input.
export const getUniformInputId = (rowId: string, field: string): string => `uniform-${rowId}-${field}`;

export const groupOptionsByGroup = (options: UniformOption[]): Map<string, UniformOption[]> => {
  const grouped = new Map<string, UniformOption[]>();
  options.forEach((option) => grouped.set(option.groupId, [...(grouped.get(option.groupId) ?? []), option]));
  grouped.forEach((groupOptions, groupId) => grouped.set(groupId, [...groupOptions].sort(bySortOrder)));
  return grouped;
};

// A photo needs a description unless it is marked decorative. Media that has not loaded yet is not flagged,
// so nothing flashes a warning while the photos load.
export const hasMissingDescription = (media: Media | null | undefined): boolean =>
  media !== null && media !== undefined && !media.isDecorative && !media.altText;

export const countOptionIssues = (options: UniformOption[], mediaById: Map<string, Media>): UniformOptionIssueCounts => {
  const missingPhotoCount = options.filter((option) => option.imageMediaId === null).length;
  const missingDescriptionCount = options.filter(
    (option) => option.imageMediaId !== null && hasMissingDescription(mediaById.get(option.imageMediaId)),
  ).length;
  return { missingPhotoCount, missingDescriptionCount, attentionCount: missingPhotoCount + missingDescriptionCount };
};

// The warning chips of a group row: what needs fixing in this group, photo first.
export const getUniformIssueLabels = (issues: UniformOptionIssueCounts): string[] => [
  ...(issues.missingPhotoCount > 0 ? [UNIFORM_GROUP_CARD_COPY.needsPhoto(issues.missingPhotoCount)] : []),
  ...(issues.missingDescriptionCount > 0
    ? [UNIFORM_GROUP_CARD_COPY.needsDescription(issues.missingDescriptionCount)]
    : []),
];
