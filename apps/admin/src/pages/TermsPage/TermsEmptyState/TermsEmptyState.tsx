import { Button, Empty } from "antd";

import { TERMS_PAGE_COPY } from "../TermsPage.constants";
import type { TermsEmptyStateProps } from "./TermsEmptyState.types";

// A year with no terms: add one, or start from last year's names with blank dates.
export const TermsEmptyState = (props: TermsEmptyStateProps) => {
  const { yearLabel, previousYearLabel, isReadOnly, onAddTerm, onCopyPrevious } = props;

  return (
    <Empty description={TERMS_PAGE_COPY.emptyYear(yearLabel)}>
      {!isReadOnly && (
        <div className="flex flex-wrap justify-center gap-2">
          <Button type="primary" onClick={onAddTerm}>
            {TERMS_PAGE_COPY.addTerm}
          </Button>
          {previousYearLabel !== null && (
            <Button onClick={onCopyPrevious}>{`${TERMS_PAGE_COPY.copyFrom} ${previousYearLabel}`}</Button>
          )}
        </div>
      )}
    </Empty>
  );
};
