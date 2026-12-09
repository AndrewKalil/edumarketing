import { createElement, useMemo } from "react";
import { Tag } from "antd";

import { BoardPage, AddButton, PageLoader } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { GradeDialog } from "./GradeDialog";
import { GradeGroup } from "./GradeGroup";
import { GRADES_COPY } from "./GradesSection.constants";
import { useGradesSection } from "./GradesSection.hooks";

// What the school offers, grouped by division. Everything autosaves into my draft.
export const GradesSection = () => {
  useSetPageTitle(GRADES_COPY.title);
  const {
    isLoading,
    isReadOnly,
    grades,
    divisionOptions,
    groups,
    editEntry,
    canAdd,
    onAddGradeHandler,
    onAddFirstHandler,
    onReorderHandler,
    onEditHandler,
    onCloseDialogHandler,
    onArchiveHandler,
    onDeleteHandler,
  } = useGradesSection();

  const countBadge = useMemo(() => createElement(Tag, null, grades.length), [grades.length]);
  useSetTitleBadge(countBadge);

  if (isLoading) return <PageLoader label={GRADES_COPY.loading} />;

  return (
    <BoardPage
      actions={
        <AddButton label={GRADES_COPY.addFirst} onClick={onAddFirstHandler} isDisabled={!canAdd} />
      }
    >
      <section className="flex min-w-0 flex-col gap-6 rounded-2xl bg-[color:var(--color-white)] p-4 md:p-5">
        <header className="flex flex-col gap-1">
          <h2 className="m-0 text-base font-semibold text-[color:var(--color-ink)]">{GRADES_COPY.sheetTitle}</h2>
          <p className="m-0 text-sm text-[color:var(--color-muted)]">{GRADES_COPY.sheetDescription}</p>
        </header>
        {groups.length === 0 ? (
          <div className="flex flex-col gap-1 py-6 text-center">
            <span className="text-sm font-semibold text-[color:var(--color-ink)]">{GRADES_COPY.noDivisionsTitle}</span>
            <span className="text-sm text-[color:var(--color-muted)]">{GRADES_COPY.noDivisionsHint}</span>
          </div>
        ) : (
          groups.map((group) => (
            <GradeGroup
              key={group.division.id}
              group={group}
              isReadOnly={isReadOnly}
              onAdd={onAddGradeHandler}
              onEdit={onEditHandler}
              onArchive={onArchiveHandler}
              onReorder={onReorderHandler}
            />
          ))
        )}
      </section>
      <GradeDialog
        entry={editEntry}
        grades={grades}
        divisionOptions={divisionOptions}
        isReadOnly={isReadOnly}
        onClose={onCloseDialogHandler}
        onArchive={onArchiveHandler}
        onDelete={onDeleteHandler}
      />
    </BoardPage>
  );
};
