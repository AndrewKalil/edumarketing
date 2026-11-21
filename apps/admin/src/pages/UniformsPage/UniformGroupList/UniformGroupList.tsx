import { createElement, useCallback } from "react";

import { SortableList } from "~components";
import type { UniformGroup } from "~services";

import { UniformGroupCard } from "../UniformGroupCard";
import { UNIFORM_GROUP_CARD_COPY, UNIFORMS_PAGE_COPY } from "../UniformsPage.constants";
import type { UniformGroupListProps } from "./UniformGroupList.types";

// The groups as a sortable list: drag a card's handle to reorder, one UniformGroupCard per group.
export const UniformGroupList = (props: UniformGroupListProps) => {
  const {
    groups,
    optionsByGroup,
    onReorderGroups,
    onArchiveGroup,
    onAddOption,
    onReorderOptions,
    onSelectOption,
    onDeleteOption,
  } = props;

  const renderItemHandler = useCallback(
    (group: UniformGroup) =>
      createElement(UniformGroupCard, {
        group,
        options: optionsByGroup.get(group.id) ?? [],
        onArchive: onArchiveGroup,
        onAddOption,
        onReorderOptions,
        onSelectOption,
        onDeleteOption,
      }),
    [optionsByGroup, onArchiveGroup, onAddOption, onReorderOptions, onSelectOption, onDeleteOption],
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
      renderItem={renderItemHandler}
      getHandleLabel={getHandleLabelHandler}
    />
  );
};
