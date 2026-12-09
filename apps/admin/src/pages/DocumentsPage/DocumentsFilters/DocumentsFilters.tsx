import { SearchBar } from "~components";

import { DOCUMENTS_PAGE_COPY } from "../DocumentsPage.constants";
import { DocumentsFilterFields } from "./DocumentsFilterFields";
import { useDocumentsFilters } from "./DocumentsFilters.hooks";
import type { DocumentsFiltersProps } from "./DocumentsFilters.types";

// Search on its own line, then the filter chips and sort.
export const DocumentsFilters = (props: DocumentsFiltersProps) => {
  const { search, typeFilter, yearFilter, sort, showArchived, schoolYears, onTypeChange, onYearChange, onSortChange, onShowArchivedChange } =
    props;
  const { onSearchChangeHandler } = useDocumentsFilters(props);

  return (
    <div className="flex w-full flex-col gap-2">
      <SearchBar
        className="w-full"
        placeholder={DOCUMENTS_PAGE_COPY.searchPlaceholder}
        value={search}
        onChange={onSearchChangeHandler}
      />
      <DocumentsFilterFields
        typeFilter={typeFilter}
        yearFilter={yearFilter}
        sort={sort}
        showArchived={showArchived}
        schoolYears={schoolYears}
        onTypeChange={onTypeChange}
        onYearChange={onYearChange}
        onSortChange={onSortChange}
        onShowArchivedChange={onShowArchivedChange}
      />
    </div>
  );
};
