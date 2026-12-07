import { ConflictChoice } from "~services";

export const CONFLICT_ROW_COPY = {
  published: "Published",
  draft: "Draft",
  choose: "Choose which value to keep",
} as const;

export const CONFLICT_CHOICE_OPTIONS = [
  { label: "Use published value", value: ConflictChoice.UsePublished },
  { label: "Keep draft value", value: ConflictChoice.KeepMine },
];

export const USE_PUBLISHED_ONLY_OPTIONS = CONFLICT_CHOICE_OPTIONS.filter(
  (option) => option.value === ConflictChoice.UsePublished,
);
