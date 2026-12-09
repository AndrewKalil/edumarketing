import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useOverlayRows } from "~providers";

import { bySortOrder } from "./useOverlayTable.utils";
import type { OverlayTableRow, UseOverlayTableOptions } from "./useOverlayTable.types";

// One content table as the person sees it: live rows plus my draft, archived rows hidden, in website order.
export const useOverlayTable = <TRow extends OverlayTableRow>(options: UseOverlayTableOptions<TRow>) => {
  const { tableName, schoolId, queryKey, queryFn, normalize } = options;

  const { data: liveRows = [], isLoading } = useQuery({
    queryKey,
    queryFn,
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayRows = useOverlayRows<TRow>({ liveRows, tableName, keyField: "id" });

  // Archived rows included, for checks that must see them too (a slug stays taken while archived).
  const allRows = useMemo(() => overlayRows.map((overlayRow) => normalize(overlayRow.row)), [overlayRows, normalize]);
  const rows = useMemo(() => allRows.filter((row) => row.archivedAt === null).sort(bySortOrder), [allRows]);
  const newRowIds = useMemo(
    () => new Set(overlayRows.filter((overlayRow) => overlayRow.isNew).map((overlayRow) => overlayRow.row.id)),
    [overlayRows],
  );

  return { rows, allRows, newRowIds, isLoading };
};
