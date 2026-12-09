import { LunchDayStatus } from "@edumarketing/domain";
import { Button, Tooltip } from "antd";
import cn from "classnames";
import { Ban, Plus } from "lucide-react";

import { TextField } from "~components";
import { LUNCH_DAYS_TABLE, LunchDayField } from "~services";

import { LunchItemList } from "../LunchItemList";
import { formatDayLabel } from "../LunchPage.utils";
import { LUNCH_DAY_COPY, LUNCH_DAY_ICON_SIZE } from "./LunchDay.constants";
import { useLunchDay } from "./LunchDay.hooks";
import type { LunchDayProps } from "./LunchDay.types";

// One weekday: its date (a pill when it is today) with add and No lunch buttons, then the note (No lunch) or the item cards.
export const LunchDay = (props: LunchDayProps) => {
  const { column, isCompact, selectedItemId, onSelectItem, onDeleteItem } = props;
  const { date, day, items, isToday } = column;
  const { status, isNoLunch, onAddHandler, onToggleNoLunchHandler, onReorderHandler } = useLunchDay(props);

  return (
    <section
      className={cn(
        "flex min-w-0 flex-col gap-3 rounded-[var(--radius-sheet)] border border-solid bg-[color:var(--color-white)] p-3",
        isToday ? "border-[color:var(--color-primary)]" : "border-transparent",
      )}
    >
      <header className="flex min-h-8 flex-wrap items-center justify-between gap-x-2">
        <div className="flex items-center gap-2">
          <h3 className="m-0 whitespace-nowrap text-sm font-semibold text-[color:var(--color-ink)]">{formatDayLabel(date)}</h3>
          {isToday ? (
            <span className="rounded-full bg-[color:var(--color-primary)] px-2 py-0.5 text-xs text-[color:var(--color-white)]">
              {LUNCH_DAY_COPY.today}
            </span>
          ) : null}
        </div>
        <div className="flex items-center">
          {isNoLunch ? null : (
            <Tooltip title={LUNCH_DAY_COPY.addItem}>
              <Button
                type="text"
                size="small"
                aria-label={LUNCH_DAY_COPY.addItem}
                icon={<Plus size={LUNCH_DAY_ICON_SIZE} />}
                onClick={onAddHandler}
              />
            </Tooltip>
          )}
          <Tooltip title={isNoLunch ? LUNCH_DAY_COPY.clearNoLunch : LUNCH_DAY_COPY.markNoLunch}>
            <Button
              type="text"
              size="small"
              aria-label={isNoLunch ? LUNCH_DAY_COPY.clearNoLunch : LUNCH_DAY_COPY.markNoLunch}
              aria-pressed={isNoLunch}
              className={cn(isNoLunch && "text-[color:var(--color-primary)]")}
              icon={<Ban size={LUNCH_DAY_ICON_SIZE} />}
              onClick={onToggleNoLunchHandler}
            />
          </Tooltip>
        </div>
      </header>
      {status === LunchDayStatus.NoLunch ? (
        day ? (
          <TextField
            label={LUNCH_DAY_COPY.note}
            tableName={LUNCH_DAYS_TABLE}
            rowId={day.id}
            field={LunchDayField.Note}
            inputId={`note-${day.id}`}
            effectiveValue={day.note}
          />
        ) : null
      ) : (
        <>
          <LunchItemList
            items={items}
            isCompact={isCompact}
            selectedItemId={selectedItemId}
            onSelect={onSelectItem}
            onDelete={onDeleteItem}
            onReorder={onReorderHandler}
          />
          {status === LunchDayStatus.ToBeConfirmed ? (
            <p className="m-0 text-xs text-[color:var(--color-muted)]">{LUNCH_DAY_COPY.toBeConfirmed}</p>
          ) : null}
        </>
      )}
    </section>
  );
};
