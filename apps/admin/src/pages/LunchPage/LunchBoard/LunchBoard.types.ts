import type { LunchDayColumn, ReorderLunchItemsOptions, ToggleNoLunchOptions } from "../LunchPage.types";

export interface LunchBoardProps {
  columns: LunchDayColumn[];
  // Phone width: one day at a time behind a tab strip, with compact cards.
  isCompact: boolean;
  selectedWeekday: number;
  onSelectWeekday: (weekday: number) => void;
  selectedItemId: string | null;
  onSelectItem: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
  onOpenCreate: (weekday: number) => void;
  onToggleNoLunch: (options: ToggleNoLunchOptions) => void;
  onReorder: (options: ReorderLunchItemsOptions) => void;
}
