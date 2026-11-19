import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "antd";
import { GripVertical } from "lucide-react";
import type { CSSProperties } from "react";

import { SORTABLE_HANDLE_ICON_SIZE } from "../SortableList.constants";
import type { SortableItemProps } from "./SortableItem.types";

// One row with its own drag handle. Only the handle is interactive for dragging, so inputs inside the row stay
// ordinary inputs for assistive technology.
export const SortableItem = (props: SortableItemProps) => {
  const { id, handleLabel, isDisabled, children } = props;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: isDisabled,
  });
  const style: CSSProperties = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.6 : 1 };

  return (
    <div ref={setNodeRef} style={style} className="flex items-start gap-3 rounded-md border border-gray-200 bg-white px-3 py-3">
      {!isDisabled && (
        <Button
          ref={setActivatorNodeRef}
          type="text"
          size="small"
          aria-label={handleLabel}
          icon={<GripVertical size={SORTABLE_HANDLE_ICON_SIZE} aria-hidden="true" />}
          className="shrink-0 cursor-grab touch-none"
          {...attributes}
          {...listeners}
        />
      )}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
};
