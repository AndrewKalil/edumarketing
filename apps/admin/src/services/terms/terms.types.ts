export interface Term {
  id: string;
  schoolId: string;
  schoolYearId: string;
  name: string;
  // YYYY-MM-DD; both null while the dates are to be confirmed.
  startsOn: string | null;
  endsOn: string | null;
  midtermNote: string | null;
  sortOrder: number;
  archivedAt: string | null;
}
