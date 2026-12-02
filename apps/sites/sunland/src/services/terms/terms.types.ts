export interface Term {
  id: string;
  name: string;
  schoolYearLabel: string;
  isCurrentYear: boolean;
  // YYYY-MM-DD; empty while the school has not confirmed them.
  startsOn: string | null;
  endsOn: string | null;
  midtermNote: string | null;
  sortOrder: number;
}
