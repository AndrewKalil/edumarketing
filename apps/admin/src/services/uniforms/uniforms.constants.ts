export const UNIFORM_GROUPS_TABLE = "uniform_groups";
export const UNIFORM_OPTIONS_TABLE = "uniform_options";

export const UNIFORMS_QUERY_KEYS = {
  all: ["content", "uniforms"],
  groups: (schoolId: string) => ["content", "uniforms", "groups", schoolId],
  options: (schoolId: string) => ["content", "uniforms", "options", schoolId],
};

export enum UniformGroupField {
  Label = "label",
  RulesMd = "rules_md",
  SortOrder = "sort_order",
}

export enum UniformOptionField {
  GroupId = "group_id",
  Caption = "caption",
  ImageMediaId = "image_media_id",
  SortOrder = "sort_order",
}
