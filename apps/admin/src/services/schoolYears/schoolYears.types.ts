export interface SchoolYear {
  id: string;
  schoolId: string;
  label: string;
  // YYYY-MM-DD
  startsOn: string;
  endsOn: string;
  isCurrent: boolean;
  themeText: string | null;
  themeReference: string | null;
  heroMediaId: string | null;
  sortOrder: number;
  archivedAt: string | null;
}
