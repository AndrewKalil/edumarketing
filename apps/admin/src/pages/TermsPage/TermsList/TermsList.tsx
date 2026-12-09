import { createElement, useCallback } from "react";

import { SortableList } from "~components";
import type { Term } from "~services";

import { TermRow } from "../TermRow";
import { TERMS_PAGE_COPY } from "../TermsPage.constants";
import type { TermsListProps } from "./TermsList.types";

// The terms of a year as a sortable list: drag a row's handle to reorder, one TermRow per row.
export const TermsList = (props: TermsListProps) => {
  const { terms, overlapNames, isReadOnly, onReorder, onRemove } = props;

  const renderItemHandler = useCallback(
    (term: Term) => createElement(TermRow, { term, overlapNames: overlapNames.get(term.id) ?? [], onRemove }),
    [overlapNames, onRemove],
  );
  const getHandleLabelHandler = useCallback(
    (term: Term) => TERMS_PAGE_COPY.reorderLabel(term.name || TERMS_PAGE_COPY.untitled),
    [],
  );

  return (
    <SortableList<Term>
      items={terms}
      variant="row"
      itemClassName="border-b border-[color:var(--color-row-line)] py-4 last:border-b-0"
      isDisabled={isReadOnly}
      onReorder={onReorder}
      renderItem={renderItemHandler}
      getHandleLabel={getHandleLabelHandler}
    />
  );
};
