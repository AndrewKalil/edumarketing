import { DndContext, closestCenter } from "@dnd-kit/core";
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { Plus } from "lucide-react";

import { UniformOptionTile } from "../UniformOptionTile";
import { UNIFORM_GRID_ICON_SIZE, UNIFORM_OPTION_COPY } from "../UniformsPage.constants";
import { useUniformOptionGrid } from "./UniformOptionGrid.hooks";
import type { UniformOptionGridProps } from "./UniformOptionGrid.types";

// The options of one group: six per row from 1280 px, four from 640 px, two on a phone, reordered by dragging a tile's grip, ending with a
// dashed "Add option" slot.
export const UniformOptionGrid = (props: UniformOptionGridProps) => {
  const { groupLabel, options, onAdd, onSelect, onDelete } = props;
  const { sensors, optionIds, onDragEndHandler } = useUniformOptionGrid(props);

  return (
    <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={onDragEndHandler}>
      <SortableContext items={optionIds} strategy={rectSortingStrategy}>
        <div className="grid grid-cols-2 content-start gap-4 sm:grid-cols-4 xl:grid-cols-6">
          {options.map((option) => (
            <UniformOptionTile key={option.id} option={option} onSelect={onSelect} onDelete={onDelete} />
          ))}
          <button
            type="button"
            aria-label={UNIFORM_OPTION_COPY.addOption(groupLabel)}
            className="flex aspect-[3/5] w-full cursor-pointer flex-col items-center justify-center gap-1 rounded-md border-2 border-dashed border-[color:var(--color-line)] bg-transparent text-sm font-medium text-[color:var(--color-primary)] hover:border-[color:var(--color-primary)] hover:bg-[color:var(--color-tint-1)]"
            onClick={onAdd}
          >
            <Plus size={UNIFORM_GRID_ICON_SIZE} aria-hidden="true" />
            {UNIFORM_OPTION_COPY.addOptionLabel}
          </button>
        </div>
      </SortableContext>
    </DndContext>
  );
};
