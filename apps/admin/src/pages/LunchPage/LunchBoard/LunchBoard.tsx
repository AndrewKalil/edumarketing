import { LunchDay } from "../LunchDay";
import { LunchDayTabs } from "../LunchDayTabs";
import type { LunchBoardProps } from "./LunchBoard.types";

// The five weekdays of the shown week across the full width (five on a wide screen, fewer per row as it narrows).
// On a phone: a tab strip and the one selected day.
export const LunchBoard = (props: LunchBoardProps) => {
  const {
    columns,
    isCompact,
    selectedWeekday,
    selectedItemId,
    onSelectWeekday,
    onSelectItem,
    onDeleteItem,
    onOpenCreate,
    onToggleNoLunch,
    onReorder,
  } = props;
  const visibleColumns = isCompact ? columns.filter((column) => column.weekday === selectedWeekday) : columns;

  return (
    <div className="flex flex-col gap-3">
      {isCompact ? <LunchDayTabs columns={columns} selectedWeekday={selectedWeekday} onSelect={onSelectWeekday} /> : null}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
        {visibleColumns.map((column) => (
          <LunchDay
            key={column.weekday}
            column={column}
            isCompact={isCompact}
            selectedItemId={selectedItemId}
            onSelectItem={onSelectItem}
            onDeleteItem={onDeleteItem}
            onOpenCreate={onOpenCreate}
            onToggleNoLunch={onToggleNoLunch}
            onReorder={onReorder}
          />
        ))}
      </div>
    </div>
  );
};
