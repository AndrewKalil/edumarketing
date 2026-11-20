import type { LunchDayColumn, ReorderLunchItemsOptions, ToggleNoLunchOptions } from "../LunchPage.types";

export interface LunchDayProps {
  column: LunchDayColumn;
  isCompact: boolean;
  selectedItemId: string | null;
  onSelectItem: (itemId: string) => void;
  onDeleteItem: (itemId: string) => void;
  // Opens the drawer to add an item to this weekday.
  onOpenCreate: (weekday: number) => void;
  onToggleNoLunch: (options: ToggleNoLunchOptions) => void;
  onReorder: (options: ReorderLunchItemsOptions) => void;
}
