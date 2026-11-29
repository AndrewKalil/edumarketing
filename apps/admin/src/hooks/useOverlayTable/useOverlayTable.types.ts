export interface OverlayTableRow {
  id: string;
  sortOrder: number;
  archivedAt: string | null;
}

export interface UseOverlayTableOptions<TRow extends OverlayTableRow> {
  tableName: string;
  schoolId: string;
  queryKey: string[];
  queryFn: () => Promise<TRow[]>;
  // A row made in my draft only carries the fields I set; this fills in the rest.
  normalize: (row: TRow) => TRow;
}
