import { DEFAULT_CURRENCY_SYMBOL, PRICE_DECIMALS } from "./LunchDayRow.constants";

export const formatPrice = (price: number): string => `${DEFAULT_CURRENCY_SYMBOL}${Number(price).toFixed(PRICE_DECIMALS)}`;

// "contains_nuts" reads as "Contains nuts".
export const formatDietaryTags = (tags: string[]): string =>
  tags
    .map((tag) => tag.replace(/[_-]+/g, " ").trim())
    .map((tag) => tag.charAt(0).toUpperCase() + tag.slice(1))
    .join(", ");
