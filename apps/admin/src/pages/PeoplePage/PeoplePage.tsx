import { createElement, useMemo } from "react";
import { Spin, Tag } from "antd";

import { BoardPage, StickyBar } from "~components";
import { useSetPageTitle, useSetTitleBadge } from "~hooks";

import { usePeoplePage } from "./hooks";
import { PeopleAddButton } from "./PeopleAddButton";
import { PeopleEmptyState } from "./PeopleEmptyState";
import { PeopleFilters } from "./PeopleFilters";
import { PeopleList } from "./PeopleList";
import { PEOPLE_PAGE_COPY } from "./PeoplePage.constants";
import { PersonDialog } from "./PersonDialog";

// Staff and student leaders in the order the website shows them. Drag to reorder; every edit opens a modal on this page
// and autosaves into my draft. The topbar's plus adds a person to the tab you are on.
export const PeoplePage = () => {
  useSetPageTitle(PEOPLE_PAGE_COPY.title);
  const {
    isLoading,
    tab,
    isStaffTab,
    yearId,
    selectedYear,
    schoolYears,
    isPastYear,
    needsConsentOnly,
    divisionId,
    divisions,
    divisionOptions,
    staffCount,
    studentCount,
    needsConsentCount,
    visibleEntries,
    activePeople,
    newPersonIds,
    editEntry,
    focus,
    isReorderDisabled,
    onTabChangeHandler,
    onYearChangeHandler,
    onNeedsConsentChangeHandler,
    onDivisionChangeHandler,
    onOpenPersonHandler,
    onClosePersonHandler,
    onAddPersonHandler,
    onReorderHandler,
    onArchivePersonHandler,
    onRestorePersonHandler,
    onDeletePersonHandler,
  } = usePeoplePage();

  const titleBadge = useMemo(
    () =>
      needsConsentCount > 0
        ? createElement(
            Tag,
            { color: "warning" },
            PEOPLE_PAGE_COPY.needConsentBadge(needsConsentCount),
          )
        : null,
    [needsConsentCount],
  );
  useSetTitleBadge(titleBadge);

  if (isLoading) return <Spin aria-label={PEOPLE_PAGE_COPY.loading} />;

  return (
    <BoardPage
      actions={
        isPastYear && !isStaffTab ? null : (
          <PeopleAddButton
            label={
              isStaffTab
                ? PEOPLE_PAGE_COPY.addStaff
                : PEOPLE_PAGE_COPY.addStudent
            }
            onClick={onAddPersonHandler}
          />
        )
      }
    >
      <div className="flex min-w-0 flex-col gap-5">
        <StickyBar>
          <PeopleFilters
            tab={tab}
            isStaffTab={isStaffTab}
            staffCount={staffCount}
            studentCount={studentCount}
            yearId={yearId}
            schoolYears={schoolYears}
            needsConsentCount={needsConsentCount}
            needsConsentOnly={needsConsentOnly}
            divisionId={divisionId}
            divisionOptions={divisionOptions}
            onTabChange={onTabChangeHandler}
            onYearChange={onYearChangeHandler}
            onNeedsConsentChange={onNeedsConsentChangeHandler}
            onDivisionChange={onDivisionChangeHandler}
          />
        </StickyBar>
        <p className="m-0 text-sm text-[color:var(--color-muted)]">
          {PEOPLE_PAGE_COPY.description}
        </p>
        {isPastYear && !isStaffTab && (
          <p className="m-0 text-sm text-[color:var(--color-muted)]">
            {PEOPLE_PAGE_COPY.notShownOnWebsite}
          </p>
        )}
        {visibleEntries.length === 0 ? (
          <PeopleEmptyState
            isStaffTab={isStaffTab}
            yearLabel={selectedYear?.label ?? ""}
            onAdd={onAddPersonHandler}
          />
        ) : (
          <PeopleList
            entries={visibleEntries}
            allPeople={activePeople}
            divisions={divisions}
            isReorderDisabled={isReorderDisabled}
            onReorder={onReorderHandler}
            onOpen={onOpenPersonHandler}
            onArchive={onArchivePersonHandler}
            onRestore={onRestorePersonHandler}
          />
        )}
      </div>
      <PersonDialog
        entry={editEntry}
        people={activePeople}
        divisions={divisions}
        divisionOptions={divisionOptions}
        schoolYears={schoolYears}
        isNewPerson={
          editEntry !== null && newPersonIds.has(editEntry.person.id)
        }
        focus={focus}
        onClose={onClosePersonHandler}
        onArchive={onArchivePersonHandler}
        onRestore={onRestorePersonHandler}
        onDelete={onDeletePersonHandler}
      />
    </BoardPage>
  );
};
