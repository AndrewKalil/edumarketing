import { useCallback, useMemo } from "react";
import { KeyboardSensor, PointerSensor, useSensor, useSensors } from "@dnd-kit/core";
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import type { DragEndEvent } from "@dnd-kit/core";

import type { UniformOptionGridProps } from "./UniformOptionGrid.types";

export const useUniformOptionGrid = (props: UniformOptionGridProps) => {
  const { options, onReorder } = props;
  const sensors = useSensors(useSensor(PointerSensor), useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }));
  const optionIds = useMemo(() => options.map((option) => option.id), [options]);

  const onDragEndHandler = useCallback(
    (event: DragEndEvent) => {
      const { active, over } = event;
      if (!over || active.id === over.id) return;
      const oldIndex = optionIds.indexOf(String(active.id));
      const newIndex = optionIds.indexOf(String(over.id));
      onReorder(arrayMove(options, oldIndex, newIndex));
    },
    [options, optionIds, onReorder],
  );

  return { sensors, optionIds, onDragEndHandler };
};
