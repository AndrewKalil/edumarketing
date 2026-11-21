import { useCallback } from "react";
import { Tag } from "antd";
import { ChevronDown, ChevronRight } from "lucide-react";

import { DocumentCard } from "./DocumentCard";
import type { DocumentCardGroupProps } from "../DocumentsPage.types";

const CHEVRON_SIZE = 14;

// One type of document: a header that collapses the group, then its cards in a responsive grid.
export const DocumentCardGroup = (props: DocumentCardGroupProps) => {
  const { type, label, entries, isCollapsed, yearLabels, usedByCounts, uploads, onToggle, onOpen, onDuplicated } = props;

  const onToggleHandler = useCallback(() => onToggle(type), [onToggle, type]);

  return (
    <section className="flex flex-col gap-3">
      <button
        type="button"
        aria-expanded={!isCollapsed}
        className="flex w-fit cursor-pointer items-center gap-2 border-0 bg-transparent p-0 text-left text-sm font-semibold text-[color:var(--color-primary)]"
        onClick={onToggleHandler}
      >
        {isCollapsed ? <ChevronRight size={CHEVRON_SIZE} aria-hidden="true" /> : <ChevronDown size={CHEVRON_SIZE} aria-hidden="true" />}
        {label}
        <Tag className="m-0">{entries.length}</Tag>
      </button>
      {!isCollapsed && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map((entry) => (
            <DocumentCard
              key={entry.document.id}
              entry={entry}
              yearLabel={entry.document.schoolYearId === null ? null : (yearLabels[entry.document.schoolYearId] ?? null)}
              usedByCount={usedByCounts[entry.document.id] ?? 0}
              upload={uploads[entry.document.id] ?? null}
              onOpen={onOpen}
              onDuplicated={onDuplicated}
            />
          ))}
        </div>
      )}
    </section>
  );
};
