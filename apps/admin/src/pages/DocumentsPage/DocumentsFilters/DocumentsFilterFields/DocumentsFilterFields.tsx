import { Checkbox, Segmented } from "antd";

import { FilterChip } from "~components";

import { DOCUMENT_SORT_OPTIONS, DOCUMENTS_PAGE_COPY } from "../../DocumentsPage.constants";
import { useDocumentsFilterFields } from "./DocumentsFilterFields.hooks";
import type { DocumentsFilterFieldsProps } from "./DocumentsFilterFields.types";

// Type and school year chips, sort and the archived toggle. They wrap on a phone.
export const DocumentsFilterFields = (props: DocumentsFilterFieldsProps) => {
  const { typeFilter, sort, showArchived, onSortChange } = props;
  const { typeOptions, yearOptions, yearValue, onTypeChangeHandler, onYearChangeHandler, onShowArchivedChangeHandler } =
    useDocumentsFilterFields(props);

  return (
    <div className="flex flex-wrap items-center gap-2">
      <FilterChip
        label={DOCUMENTS_PAGE_COPY.typeLabel}
        allLabel={DOCUMENTS_PAGE_COPY.allTypes}
        options={typeOptions}
        value={typeFilter}
        onChange={onTypeChangeHandler}
      />
      <FilterChip
        label={DOCUMENTS_PAGE_COPY.yearLabel}
        allLabel={DOCUMENTS_PAGE_COPY.allYears}
        options={yearOptions}
        value={yearValue}
        onChange={onYearChangeHandler}
      />
      <Segmented aria-label={DOCUMENTS_PAGE_COPY.sortLabel} options={DOCUMENT_SORT_OPTIONS} value={sort} onChange={onSortChange} />
      <Checkbox checked={showArchived} onChange={onShowArchivedChangeHandler}>
        {DOCUMENTS_PAGE_COPY.showArchived}
      </Checkbox>
    </div>
  );
};
