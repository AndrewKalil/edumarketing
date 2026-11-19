export interface SchoolYear {
  id: string;
  schoolId: string;
  label: string;
  // YYYY-MM-DD
  startsOn: string;
  endsOn: string;
  isCurrent: boolean;
  sortOrder: number;
  archivedAt: string | null;
}
