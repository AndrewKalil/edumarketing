import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Button } from "antd";
import cn from "classnames";
import { GripVertical } from "lucide-react";
import type { CSSProperties } from "react";

import { SORTABLE_HANDLE_ICON_SIZE } from "../SortableList.constants";
import type { SortableItemProps } from "./SortableItem.types";

// One row with its own drag handle. Only the handle is interactive for dragging, so inputs inside the row stay
// ordinary inputs for assistive technology.
export const SortableItem = (props: SortableItemProps) => {
  const { id, handleLabel, isDisabled, variant, handleClassName, className, children } = props;
  const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
    id,
    disabled: isDisabled,
  });
  // Plain rows bring their own card: the handle shows on hover, on keyboard focus, and always on touch screens.
  const isPlain = variant === "plain";
  const style: CSSProperties = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.6 : 1 };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={cn(
        "flex",
        variant === "row" ? "items-center" : "items-start",
        variant === "bordered" ? "gap-3 rounded-md border border-gray-200 bg-white px-3 py-3" : "gap-1",
        isPlain && "group relative",
        className,
      )}
    >
      {!isDisabled && (
        <Button
          ref={setActivatorNodeRef}
          type="text"
          size="small"
          aria-label={handleLabel}
          icon={<GripVertical size={SORTABLE_HANDLE_ICON_SIZE} aria-hidden="true" />}
          className={cn(
            "shrink-0 cursor-grab touch-none",
            isPlain &&
              "opacity-0 focus-visible:opacity-100 group-hover:opacity-100 group-focus-within:opacity-100 [@media(hover:none)]:opacity-100 md:absolute md:-left-6 md:top-0",
            handleClassName,
          )}
          {...attributes}
          {...listeners}
        />
      )}
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
};
