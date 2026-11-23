import { createElement, useCallback, useState } from "react";

import { SortableList } from "~components";
import type { UniformGroup } from "~services";

import { UniformGroupCard } from "../UniformGroupCard";
import { UNIFORM_GROUP_CARD_COPY, UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import type { UniformGroupListProps } from "./UniformGroupList.types";

// The groups as a sortable list: drag a card's handle to reorder, one UniformGroupCard per group. Only one group is
// open at a time, and the open one closes while it is being dragged so it is easy to carry.
export const UniformGroupList = (props: UniformGroupListProps) => {
  const {
    groups,
    optionsByGroup,
    openGroupId,
    onToggleGroup,
    onReorderGroups,
    onArchiveGroup,
    onAddOption,
    onReorderOptions,
    onSelectOption,
    onDeleteOption,
  } = props;

  const [isDragging, setIsDragging] = useState(false);
  const onDragStartHandler = useCallback(() => setIsDragging(true), []);
  const onDragStopHandler = useCallback(() => setIsDragging(false), []);

  const renderItemHandler = useCallback(
    (group: UniformGroup) =>
      createElement(UniformGroupCard, {
        group,
        options: optionsByGroup.get(group.id) ?? [],
        isOpen: group.id === openGroupId && !isDragging,
        onToggle: onToggleGroup,
        onArchive: onArchiveGroup,
        onAddOption,
        onReorderOptions,
        onSelectOption,
        onDeleteOption,
      }),
    [optionsByGroup, openGroupId, isDragging, onToggleGroup, onArchiveGroup, onAddOption, onReorderOptions, onSelectOption, onDeleteOption],
  );
  const getHandleLabelHandler = useCallback(
    (group: UniformGroup) => UNIFORM_GROUP_CARD_COPY.reorderLabel(group.label || UNIFORMS_PAGE_COPY.untitledGroup),
    [],
  );

  return (
    <SortableList<UniformGroup>
      items={groups}
      variant="plain"
      onReorder={onReorderGroups}
      onDragStart={onDragStartHandler}
      onDragStop={onDragStopHandler}
      renderItem={renderItemHandler}
      getHandleLabel={getHandleLabelHandler}
    />
  );
};
