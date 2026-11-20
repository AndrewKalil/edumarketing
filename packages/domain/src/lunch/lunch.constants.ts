import { LunchItemKind } from "../enums";

export const LUNCH_WEEKDAYS = [1, 2, 3, 4, 5] as const;

export const LUNCH_ITEM_KIND_LABELS: Record<LunchItemKind, string> = {
  [LunchItemKind.Main]: "Main",
  [LunchItemKind.Side]: "Side",
  [LunchItemKind.Drink]: "Drink",
  [LunchItemKind.Dessert]: "Dessert",
  [LunchItemKind.Snack]: "Snack",
};

export enum LunchDayStatus {
  Served = "served",
  NoLunch = "no-lunch",
  ToBeConfirmed = "to-be-confirmed",
}
