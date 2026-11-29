import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";

import type { UseAcademicsTableOptions } from "../AcademicsPage.types";

// One academics table as the person sees it: live rows plus my draft, prepared for display.
export const useAcademicsTable = <TRow extends { id: string }>(options: UseAcademicsTableOptions<TRow>) => {
  const { tableName, schoolId, queryKey, queryFn, normalize, prepare } = options;

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey,
    queryFn,
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<TRow>({ liveRows, tableName, keyField: "id" });

  const rows = useMemo(() => {
    const normalized = overlayRows.map((overlayRow) => normalize(overlayRow.row));
    return prepare ? prepare(normalized) : normalized;
  }, [overlayRows, normalize, prepare]);
  const newRowIds = useMemo(
    () => new Set(overlayRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [overlayRows],
  );

  return { rows, newRowIds, isLoading };
};
