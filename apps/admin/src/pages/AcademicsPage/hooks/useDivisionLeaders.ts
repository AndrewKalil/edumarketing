import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";

import { useCurrentSchool } from "~hooks";
import { useOverlayRows } from "~providers";
import { PEOPLE_QUERY_KEYS, PEOPLE_TABLE, getPeople } from "~services";

import { getLeaderCandidates } from "../DivisionsSection/DivisionsSection.utils";
import type { LeaderSource } from "../DivisionsSection/DivisionsSection.types";

// Active staff (live plus my draft) who can lead a division, in People order. The chart and Grades both name them.
export const useDivisionLeaders = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

  const { data: livePeople = [], isLoading } = useQuery({
    queryKey: PEOPLE_QUERY_KEYS.list(schoolId),
    queryFn: () => getPeople(schoolId),
    enabled: schoolId !== "",
    refetchOnWindowFocus: false,
  });
  const overlayPeople = useOverlayRows<LeaderSource>({ liveRows: livePeople, tableName: PEOPLE_TABLE, keyField: "id" });
  const leaders = useMemo(() => getLeaderCandidates(overlayPeople.map((overlayRow) => overlayRow.row)), [overlayPeople]);

  return { leaders, isLoading };
};
