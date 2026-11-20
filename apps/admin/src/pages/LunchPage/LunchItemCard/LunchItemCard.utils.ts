import { LUNCH_ITEM_KIND_LABELS } from "@edumarketing/domain";
import type { LunchItem } from "@edumarketing/domain";

import { LUNCH_META_SEPARATOR, LUNCH_PRICE_DECIMALS } from "./LunchItemCard.constants";

// "Main · 5.00" (no currency symbol: the school's currency is not known to the app).
export const formatLunchItemMeta = (item: LunchItem): string =>
  [LUNCH_ITEM_KIND_LABELS[item.kind], item.price === null ? null : item.price.toFixed(LUNCH_PRICE_DECIMALS)]
    .filter((part): part is string => part !== null)
    .join(LUNCH_META_SEPARATOR);
