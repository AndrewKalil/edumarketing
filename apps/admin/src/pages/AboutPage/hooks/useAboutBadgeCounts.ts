import { countNeedingConfirmation } from "~components";
import { AboutSection } from "~constants";
import { useCurrentSchool, useOverlayTable, useSchoolDetails } from "~hooks";
import {
  ABOUT_QUERY_KEYS,
  ABOUT_REASONS_TABLE,
  HISTORY_ITEMS_TABLE,
  PRINCIPLES_TABLE,
  getHistoryItems,
  getPrinciples,
  getReasons,
} from "~services";

import { HISTORY_COLUMNS, PRINCIPLE_COLUMNS, REASON_COLUMNS } from "../AboutPage.constants";
import { normalizeHistoryItem, normalizePrinciple, normalizeReason } from "../AboutPage.utils";

// How many items in each About list still need the school's input, for the section menu.
export const useAboutBadgeCounts = (): Record<string, number> => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";
  const { details } = useSchoolDetails();

  const reasons = useOverlayTable({
    tableName: ABOUT_REASONS_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.reasons(schoolId),
    queryFn: () => getReasons(schoolId),
    normalize: normalizeReason,
  });
  const history = useOverlayTable({
    tableName: HISTORY_ITEMS_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.history(schoolId),
    queryFn: () => getHistoryItems(schoolId),
    normalize: normalizeHistoryItem,
  });
  const principles = useOverlayTable({
    tableName: PRINCIPLES_TABLE,
    schoolId,
    queryKey: ABOUT_QUERY_KEYS.principles(schoolId),
    queryFn: () => getPrinciples(schoolId),
    normalize: normalizePrinciple,
  });

  return {
    [AboutSection.WhyUs]: countNeedingConfirmation({ rows: reasons.rows, columns: REASON_COLUMNS, details }),
    [AboutSection.History]: countNeedingConfirmation({ rows: history.rows, columns: HISTORY_COLUMNS, details }),
    [AboutSection.Principles]: countNeedingConfirmation({ rows: principles.rows, columns: PRINCIPLE_COLUMNS, details }),
  };
};
