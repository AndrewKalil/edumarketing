import { Select } from "@kalortech/shared-components";
import { Checkbox, Segmented } from "antd";

import { ALL_TYPES, DOCUMENT_SORT_OPTIONS, DOCUMENTS_PAGE_COPY } from "../../DocumentsPage.constants";
import { useDocumentsFilterFields } from "./DocumentsFilterFields.hooks";
import type { DocumentsFilterFieldsProps } from "./DocumentsFilterFields.types";

// Type, school year, sort and archived toggle. One column on a phone, two by two on a tablet, one line on desktop.
export const DocumentsFilterFields = (props: DocumentsFilterFieldsProps) => {
  const { typeFilter, yearFilter, sort, showArchived, onSortChange } = props;
  const { typeOptions, yearOptions, onTypeChangeHandler, onYearChangeHandler, onShowArchivedChangeHandler } =
    useDocumentsFilterFields(props);

  return (
    <div className="grid grid-cols-1 items-center gap-2 sm:grid-cols-2 lg:grid-cols-4 lg:gap-3">
      <Select<string>
        className="w-full"
        aria-label={DOCUMENTS_PAGE_COPY.typeLabel}
        value={typeFilter ?? ALL_TYPES}
        options={typeOptions}
        onChange={onTypeChangeHandler}
      />
      <Select<string>
        className="w-full"
        aria-label={DOCUMENTS_PAGE_COPY.yearLabel}
        value={yearFilter}
        options={yearOptions}
        onChange={onYearChangeHandler}
      />
      <Segmented
        block
        aria-label={DOCUMENTS_PAGE_COPY.sortLabel}
        options={DOCUMENT_SORT_OPTIONS}
        value={sort}
        onChange={onSortChange}
      />
      <Checkbox checked={showArchived} onChange={onShowArchivedChangeHandler}>
        {DOCUMENTS_PAGE_COPY.showArchived}
      </Checkbox>
    </div>
  );
};
