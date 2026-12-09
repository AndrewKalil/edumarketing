import { useCallback } from "react";
import { DndContext, KeyboardSensor, PointerSensor, closestCenter, useSensor, useSensors } from "@dnd-kit/core";
import { SortableContext, arrayMove, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";
import cn from "classnames";
import type { DragEndEvent } from "@dnd-kit/core";

import { SortableItem } from "./SortableItem";
import type { SortableListItem, SortableListProps } from "./SortableList.types";

// A vertical list that reorders by dragging a row's handle or with the keyboard (focus the handle, Space, arrows, Space).
export const SortableList = <TItem extends SortableListItem>(props: SortableListProps<TItem>) => {
  const {
    items,
    renderItem,
    getHandleLabel,
    onReorder,
    isDisabled = false,
    variant = "bordered",
    handleClassName,
    itemClassName,
    onDragStart,
    onDragStop,
  } = props;
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));

  const onDragEndHandler = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      onDragStop?.();
      if (!over || active.id === over.id) return;
      const oldIndex = items.findIndex((item) => item.id === String(active.id));
      const newIndex = items.findIndex((item) => item.id === String(over.id));
      onReorder(arrayMove(items, oldIndex, newIndex));
    },
    [items, onReorder, onDragStop],
  );

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragStart={onDragStart} onDragEnd={onDragEndHandler} onDragCancel={onDragStop}>
      <SortableContext items={items.map((item) => item.id)} strategy={verticalListSortingStrategy}>
        <div className={cn("flex flex-col", variant !== "row" && "gap-2")}>
          {items.map((item) => (
            <SortableItem
              key={item.id}
              id={item.id}
              handleLabel={getHandleLabel(item)}
              isDisabled={isDisabled}
              variant={variant}
              handleClassName={handleClassName}
              className={itemClassName}
            >
              {renderItem(item)}
            </SortableItem>
          ))}
        </div>
      </SortableContext>
    </DndContext>
  );
};
