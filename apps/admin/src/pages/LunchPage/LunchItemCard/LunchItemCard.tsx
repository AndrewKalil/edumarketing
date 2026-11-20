import { PopConfirmButton } from "@kalortech/shared-components";
import cn from "classnames";
import { ImagePlus, Trash2 } from "lucide-react";

import {
  LUNCH_ITEM_CARD_COPY,
  LUNCH_ITEM_CARD_DELETE_ICON_SIZE,
  LUNCH_ITEM_CARD_ICON_SIZE,
} from "./LunchItemCard.constants";
import { useLunchItemCard } from "./LunchItemCard.hooks";
import { formatLunchItemMeta } from "./LunchItemCard.utils";
import type { LunchItemCardProps } from "./LunchItemCard.types";

// A photo-topped card for one food item. Selecting it opens the edit drawer; hovering it reveals a delete button.
export const LunchItemCard = (props: LunchItemCardProps) => {
  const { item, isCompact, isSelected } = props;
  const { imageUrl, onSelectHandler, onDeleteHandler } = useLunchItemCard(props);

  return (
    <div className="group relative w-full min-w-0">
      <button
        type="button"
        aria-pressed={isSelected}
        className={cn(
          "flex w-full min-w-0 cursor-pointer overflow-hidden rounded-lg border border-solid bg-[color:var(--color-white)] p-0 text-left",
          isCompact ? "flex-row items-center gap-3" : "flex-col",
          isSelected
            ? "border-[color:var(--color-primary)] ring-2 ring-[color:var(--color-primary)]"
            : "border-[color:var(--color-line)]",
        )}
        onClick={onSelectHandler}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt=""
            className={cn("object-cover", isCompact ? "h-[72px] w-[72px] shrink-0" : "aspect-video w-full")}
          />
        ) : (
          <span
            className={cn(
              "flex flex-col items-center justify-center gap-1 bg-[color:var(--color-tint-2)] text-xs text-[color:var(--color-muted)]",
              isCompact ? "h-[72px] w-[72px] shrink-0" : "aspect-video w-full",
            )}
          >
            <ImagePlus size={LUNCH_ITEM_CARD_ICON_SIZE} aria-hidden="true" />
            {LUNCH_ITEM_CARD_COPY.addPhoto}
          </span>
        )}
        <span className={cn("flex min-w-0 flex-col gap-0.5", isCompact ? "py-2 pr-3" : "px-3 py-2")}>
          <span className="truncate text-sm font-medium text-[color:var(--color-ink)]" title={item.name}>
            {item.name}
          </span>
          <span className="flex min-w-0 items-center gap-2 text-xs">
            <span className="truncate text-[color:var(--color-muted)]">{formatLunchItemMeta(item)}</span>
            {item.isSpecial ? (
              <span className="shrink-0 font-medium text-[color:var(--color-ink-2)]">{LUNCH_ITEM_CARD_COPY.special}</span>
            ) : null}
          </span>
        </span>
      </button>
      {isCompact ? null : (
      <div className="absolute right-2 top-2 rounded-md bg-[color:var(--color-white)] opacity-0 shadow-sm transition-opacity focus-within:opacity-100 group-hover:opacity-100">
        <PopConfirmButton
          Icon={Trash2}
          size={LUNCH_ITEM_CARD_DELETE_ICON_SIZE}
          type="text"
          danger
          tooltip={LUNCH_ITEM_CARD_COPY.delete}
          title={LUNCH_ITEM_CARD_COPY.deleteConfirm}
          okText={LUNCH_ITEM_CARD_COPY.deleteOk}
          cancelText={LUNCH_ITEM_CARD_COPY.deleteCancel}
          showPopConfirm
          onConfirm={onDeleteHandler}
        />
      </div>
      )}
    </div>
  );
};
