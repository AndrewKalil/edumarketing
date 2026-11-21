export interface UniformGroup {
  id: string;
  schoolId: string;
  // For example "Pre-K to Grade 3".
  label: string;
  rulesMd: string | null;
  sortOrder: number;
  archivedAt: string | null;
}

export interface UniformOption {
  id: string;
  schoolId: string;
  groupId: string;
  caption: string;
  imageMediaId: string | null;
  sortOrder: number;
}
