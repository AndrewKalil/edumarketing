import { Input } from "@kalortech/shared-components";
import { Search } from "lucide-react";

import { DOCUMENTS_PAGE_COPY } from "../DocumentsPage.constants";
import { DocumentsFilterFields } from "./DocumentsFilterFields";
import { useDocumentsFilters } from "./DocumentsFilters.hooks";
import type { DocumentsFiltersProps } from "./DocumentsFilters.types";

const ICON_SIZE = 15;

// Search on its own line, then the other filters: four across on desktop, two by two on tablet, stacked on a phone.
export const DocumentsFilters = (props: DocumentsFiltersProps) => {
  const { search, typeFilter, yearFilter, sort, showArchived, schoolYears, onTypeChange, onYearChange, onSortChange, onShowArchivedChange } =
    props;
  const { onSearchChangeHandler } = useDocumentsFilters(props);

  return (
    <div className="flex w-full flex-col gap-2">
      <Input
        className="w-full"
        aria-label={DOCUMENTS_PAGE_COPY.searchPlaceholder}
        placeholder={DOCUMENTS_PAGE_COPY.searchPlaceholder}
        prefix={<Search size={ICON_SIZE} aria-hidden="true" />}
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
