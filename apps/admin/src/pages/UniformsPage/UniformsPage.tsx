import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { BoardPage, AddButton, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { useUniformsPage } from "./hooks";
import { UniformGroupList } from "./UniformGroupList";
import { UniformOptionDialog } from "./UniformOptionDialog";
import { UniformsEmptyState } from "./UniformsEmptyState";
import { UNIFORMS_PAGE_COPY } from "./UniformsPage.constants";
import { UniformsStrip } from "./UniformsStrip";

// Uniform guidance by grade group. One card per group (drag to reorder, one open at a time), each with its captioned photos and rules.
// Everything autosaves into my draft; the topbar's plus adds a group.
export const UniformsPage = () => {
  useSetPageTitle(UNIFORMS_PAGE_COPY.title);
  const {
    isLoading,
    groups,
    optionsByGroup,
    openGroupId,
    attentionCount,
    selectedOption,
    guideDocument,
    onAddGroupHandler,
    onToggleGroupHandler,
    onAddOptionHandler,
    onReorderGroupsHandler,
    onReorderOptionsHandler,
    onArchiveGroupHandler,
    onDeleteOptionHandler,
    onSelectOptionHandler,
    onCloseOptionHandler,
  } = useUniformsPage();

  const titleBadge = useMemo(
    () =>
      attentionCount > 0
        ? createElement(Tag, { color: "warning" }, UNIFORMS_PAGE_COPY.needAttention(attentionCount))
        : null,
    [attentionCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <PageLoader label={UNIFORMS_PAGE_COPY.loading} />;

  return (
    <BoardPage
      description={UNIFORMS_PAGE_COPY.description}
      actions={<AddButton label={UNIFORMS_PAGE_COPY.addGroup} onClick={onAddGroupHandler} />}
    >
      <div className="flex min-w-0 flex-col gap-5">
        <UniformsStrip guideDocument={guideDocument} />
        {groups.length === 0 ? (
          <UniformsEmptyState onAddGroup={onAddGroupHandler} />
        ) : (
          <UniformGroupList
            groups={groups}
            optionsByGroup={optionsByGroup}
            openGroupId={openGroupId}
            onToggleGroup={onToggleGroupHandler}
            onReorderGroups={onReorderGroupsHandler}
            onArchiveGroup={onArchiveGroupHandler}
            onAddOption={onAddOptionHandler}
            onReorderOptions={onReorderOptionsHandler}
            onSelectOption={onSelectOptionHandler}
            onDeleteOption={onDeleteOptionHandler}
          />
        )}
      </div>
      <UniformOptionDialog option={selectedOption} onClose={onCloseOptionHandler} />
    </BoardPage>
  );
};
