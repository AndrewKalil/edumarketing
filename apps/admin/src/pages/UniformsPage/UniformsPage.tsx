import { createElement, useMemo } from "react";
import { Spin, Tag } from "antd";

import { BoardPage } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { UniformGroupList } from "./UniformGroupList";
import { UniformOptionDialog } from "./UniformOptionDialog";
import { UniformsAddGroupButton } from "./UniformsAddGroupButton";
import { UniformsEmptyState } from "./UniformsEmptyState";
import { UNIFORMS_PAGE_COPY } from "./UniformsPage.constants";
import { useUniformsPage } from "./UniformsPage.hooks";
import { UniformsStrip } from "./UniformsStrip";

// Uniform guidance by grade group. One card per group (drag to reorder), each with its rules and captioned photos.
// Everything autosaves into my draft; the topbar's plus adds a group.
export const UniformsPage = () => {
  useSetPageTitle(UNIFORMS_PAGE_COPY.title);
  const {
    isLoading,
    groups,
    optionsByGroup,
    missingPhotoCount,
    selectedOption,
    guideDocument,
    onAddGroupHandler,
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
      missingPhotoCount > 0
        ? createElement(Tag, { color: "warning" }, UNIFORMS_PAGE_COPY.needPhoto(missingPhotoCount))
        : null,
    [missingPhotoCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <Spin aria-label={UNIFORMS_PAGE_COPY.loading} />;

  return (
    <BoardPage
      description={UNIFORMS_PAGE_COPY.description}
      actions={<UniformsAddGroupButton onClick={onAddGroupHandler} />}
    >
      <div className="flex min-w-0 flex-col gap-5">
        <UniformsStrip guideDocument={guideDocument} />
        {groups.length === 0 ? (
          <UniformsEmptyState onAddGroup={onAddGroupHandler} />
        ) : (
          <UniformGroupList
            groups={groups}
            optionsByGroup={optionsByGroup}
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
