import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";

import { bySortOrder } from "../AdmissionsPage.utils";
import type { UseAdmissionTableOptions } from "../AdmissionsPage.types";

// One admissions table as the person sees it: live rows plus my draft, archived rows hidden, in website order.
export const useAdmissionTable = <TRow extends { id: string; sortOrder: number; archivedAt: string | null }>(
  options: UseAdmissionTableOptions<TRow>,
) => {
  const { tableName, schoolId, queryKey, queryFn, normalize } = options;

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey,
    queryFn,
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<TRow>({ liveRows, tableName, keyField: "id" });

  const rows = useMemo(
    () =>
      overlayRows
        .map((overlayRow) => normalize(overlayRow.row))
        .filter((row) => row.archivedAt === null)
        .sort(bySortOrder),
    [overlayRows, normalize],
  );
  const newRowIds = useMemo(
    () => new Set(overlayRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [overlayRows],
  );

  return { rows, newRowIds, isLoading };
};
