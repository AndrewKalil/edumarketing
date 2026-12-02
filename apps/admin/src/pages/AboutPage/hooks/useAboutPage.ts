import { countNeedingConfirmation } from "~components";
import { useCurrentSchool, useOverlayTable } from "~hooks";
import {
  ABOUT_QUERY_KEYS,
  ABOUT_REASONS_TABLE,
  HISTORY_ITEMS_TABLE,
  PRINCIPLES_TABLE,
  getHistoryItems,
  getPrinciples,
  getReasons,
} from "~services";

import { AboutTab, HISTORY_COLUMNS, PRINCIPLE_COLUMNS, REASON_COLUMNS } from "../AboutPage.constants";
import { normalizeHistoryItem, normalizePrinciple, normalizeReason } from "../AboutPage.utils";

// The three lists behind the website's About page, plus the counts the topbar shows.
export const useAboutPage = () => {
  const { school } = useCurrentSchool();
  const schoolId = school?.id ?? "";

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

  const itemCount = reasons.rows.length + history.rows.length + principles.rows.length;
  const unconfirmedByTab: Record<AboutTab, number> = {
    [AboutTab.Reasons]: countNeedingConfirmation(reasons.rows, REASON_COLUMNS),
    [AboutTab.History]: countNeedingConfirmation(history.rows, HISTORY_COLUMNS),
    [AboutTab.Principles]: countNeedingConfirmation(principles.rows, PRINCIPLE_COLUMNS),
  };
  const unconfirmedCount = Object.values(unconfirmedByTab).reduce((total, count) => total + count, 0);

  return {
    isLoading: reasons.isLoading || history.isLoading || principles.isLoading,
    reasons,
    history,
    principles,
    itemCount,
    unconfirmedCount,
    unconfirmedByTab,
  };
};
