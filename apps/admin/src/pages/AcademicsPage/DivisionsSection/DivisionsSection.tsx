import { createElement, useMemo } from "react";
import { Button, Spin, Tag, Tooltip } from "antd";
import { Plus } from "lucide-react";

import { BoardPage } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { DivisionChart } from "./DivisionChart";
import { DivisionDialog } from "./DivisionDialog";
import { DivisionList } from "./DivisionList";
import { DIVISION_ICON_SIZE, DIVISIONS_COPY } from "./DivisionsSection.constants";
import { useDivisionsSection } from "./DivisionsSection.hooks";
import { flattenDivisionTree } from "./DivisionsSection.utils";

// How the school is led: a chart on desktop, an indented list on phones. Everything autosaves into my draft.
export const DivisionsSection = () => {
  useSetPageTitle(DIVISIONS_COPY.title);
  const {
    isLoading,
    isReadOnly,
    divisions,
    divisionOptions,
    leaderOptions,
    tree,
    views,
    selectedId,
    editView,
    onInsertHandler,
    onAddTopLevelHandler,
    onSelectHandler,
    onEditHandler,
    onCloseDialogHandler,
    onArchiveHandler,
    onDeleteHandler,
  } = useDivisionsSection();

  const countBadge = useMemo(() => createElement(Tag, null, divisions.length), [divisions.length]);
  useSetTitleBadge(countBadge);
  const listItems = useMemo(() => flattenDivisionTree(tree, views), [tree, views]);

  if (isLoading) return <Spin aria-label={DIVISIONS_COPY.loading} />;

  return (
    <BoardPage
      actions={
        <Tooltip title={DIVISIONS_COPY.addTopLevel}>
          <Button
            type="primary"
            aria-label={DIVISIONS_COPY.addTopLevel}
            disabled={isReadOnly}
            icon={<Plus size={DIVISION_ICON_SIZE} aria-hidden="true" />}
            onClick={onAddTopLevelHandler}
          />
        </Tooltip>
      }
    >
      <section className="flex flex-col gap-4 rounded-2xl bg-[color:var(--color-white)] p-5">
        <header className="flex flex-col gap-1">
          <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{DIVISIONS_COPY.sheetTitle}</h2>
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{DIVISIONS_COPY.sheetDescription}</p>
        </header>
        {tree.length === 0 ? (
          <div className="flex flex-col gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-[color:var(--color-ink)]">{DIVISIONS_COPY.emptyTitle}</span>
            <span className="text-sm text-[color:var(--color-muted)]">{DIVISIONS_COPY.emptyHint}</span>
          </div>
        ) : (
          <>
            <div className="hidden overflow-x-auto px-2 py-4 md:block">
              <DivisionChart
                nodes={tree}
                views={views}
                selectedId={selectedId}
                isReadOnly={isReadOnly}
                isRoot
                onSelect={onSelectHandler}
                onInsert={onInsertHandler}
              />
            </div>
            <DivisionList items={listItems} isReadOnly={isReadOnly} onEdit={onEditHandler} onInsert={onInsertHandler} />
            <p className="m-0 hidden text-sm text-[color:var(--color-muted)] md:block">{DIVISIONS_COPY.hint}</p>
          </>
        )}
      </section>
      {!isReadOnly && (
        <Button
          type="primary"
          shape="circle"
          size="large"
          aria-label={DIVISIONS_COPY.addTopLevel}
          icon={<Plus size={DIVISION_ICON_SIZE} aria-hidden="true" />}
          className="!fixed bottom-6 right-6 z-20 shadow-md md:!hidden"
          onClick={onAddTopLevelHandler}
        />
      )}
      <DivisionDialog
        view={editView}
        divisions={divisions}
        divisionOptions={divisionOptions}
        leaderOptions={leaderOptions}
        isReadOnly={isReadOnly}
        onClose={onCloseDialogHandler}
        onArchive={onArchiveHandler}
        onDelete={onDeleteHandler}
      />
    </BoardPage>
  );
};
