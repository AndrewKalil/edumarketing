import { createElement, useCallback } from "react";
import type { LunchItem } from "@edumarketing/domain";

import { SortableList } from "~components";

import { LunchItemCard } from "../LunchItemCard";
import { LUNCH_ITEM_LIST_COPY } from "./LunchItemList.constants";
import type { LunchItemListProps } from "./LunchItemList.types";

// The item cards of one day as a sortable list: drag a card's handle to reorder.
export const LunchItemList = (props: LunchItemListProps) => {
  const { items, isCompact, selectedItemId, onSelect, onDelete, onReorder } = props;

  const renderItemHandler = useCallback(
    (item: LunchItem) =>
      createElement(LunchItemCard, { item, isCompact, isSelected: item.id === selectedItemId, onSelect, onDelete }),
    [isCompact, selectedItemId, onSelect, onDelete],
  );
  const getHandleLabelHandler = useCallback((item: LunchItem) => LUNCH_ITEM_LIST_COPY.reorderLabel(item.name), []);

  return (
    <SortableList<LunchItem>
      items={items}
      renderItem={renderItemHandler}
      getHandleLabel={getHandleLabelHandler}
      variant="plain"
      onReorder={onReorder}
    />
  );
};
