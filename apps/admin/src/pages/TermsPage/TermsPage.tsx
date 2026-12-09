import { FormControlLabel, Select } from "@kalortech/shared-components";
import { Button } from "antd";

import { BoardPage } from "~components";
import { useSetPageTitle , useIsReadOnly } from "~hooks";

import { useTermsPage } from "./hooks";
import { TermsEmptyState } from "./TermsEmptyState";
import { TermsList } from "./TermsList";
import { TERMS_PAGE_COPY } from "./TermsPage.constants";
import { TermsPlaceholder } from "./TermsPlaceholder";

// Term dates of one school year: add, reorder, remove. Fields autosave; removing offers Undo for a few seconds.
export const TermsPage = () => {
  useSetPageTitle(TERMS_PAGE_COPY.title);
  const isReadOnly = useIsReadOnly();
  const {
    isLoading,
    years,
    selectedYear,
    previousYear,
    previousTermCount,
    terms,
    overlapNames,
    onYearChangeHandler,
    onAddTermHandler,
    onCopyPreviousHandler,
    onReorderHandler,
    onRemoveHandler,
  } = useTermsPage();

  if (isLoading || selectedYear === null) return <TermsPlaceholder isLoading={isLoading} />;

  const yearOptions = years.map((year) => ({ value: year.id, label: year.label }));

  return (
    <BoardPage
      title={TERMS_PAGE_COPY.title}
      description={TERMS_PAGE_COPY.description}
      actions={
        <FormControlLabel label={TERMS_PAGE_COPY.yearLabel} name="school-year">
          <Select
            id="school-year"
            name="school-year"
            value={selectedYear.id}
            options={yearOptions}
            onChange={onYearChangeHandler}
          />
        </FormControlLabel>
      }
    >
      {terms.length === 0 && (
        <TermsEmptyState
          yearLabel={selectedYear.label}
          previousYearLabel={previousYear !== null && previousTermCount > 0 ? previousYear.label : null}
          isReadOnly={isReadOnly}
          onAddTerm={onAddTermHandler}
          onCopyPrevious={onCopyPreviousHandler}
        />
      )}
      {terms.length > 0 && (
        <div className="flex flex-col gap-4 rounded-[var(--radius-sheet)] bg-[color:var(--color-white)] px-6 py-2">
          <TermsList
            terms={terms}
            overlapNames={overlapNames}
            isReadOnly={isReadOnly}
            onReorder={onReorderHandler}
            onRemove={onRemoveHandler}
          />
          {!isReadOnly && (
            <div>
              <Button onClick={onAddTermHandler}>{TERMS_PAGE_COPY.addTerm}</Button>
            </div>
          )}
        </div>
      )}
    </BoardPage>
  );
};
