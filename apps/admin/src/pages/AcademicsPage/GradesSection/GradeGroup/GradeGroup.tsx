import { createElement, useCallback } from "react";

import { SheetGroup, SortableList } from "~components";

import { GradeRow } from "../GradeRow";
import { GRADES_COPY } from "../GradesSection.constants";
import { useGradeGroup } from "./GradeGroup.hooks";
import styles from "./GradeGroup.module.scss";
import type { GradeEntry } from "../GradesSection.types";
import type { GradeGroupProps } from "./GradeGroup.types";

// One division: who leads it, its grades in order (drag to reorder within it), and Add grade.
export const GradeGroup = (props: GradeGroupProps) => {
  const { group, isReadOnly, onEdit, onArchive, onReorder } = props;
  const { division, leaderName, entries } = group;
  const { onAddHandler, getHandleLabel } = useGradeGroup(props);

  const renderItemHandler = useCallback(
    (entry: GradeEntry) =>
      createElement(GradeRow, { entry, isReadOnly, toolClassName: styles.tool, onEdit, onArchive }),
    [isReadOnly, onEdit, onArchive],
  );

  return (
    <SheetGroup
      title={division.name}
      subtitle={leaderName === null ? GRADES_COPY.noLeader : GRADES_COPY.ledBy(leaderName)}
      actionLabel={GRADES_COPY.add}
      actionAriaLabel={GRADES_COPY.addTo(division.name)}
      isActionDisabled={isReadOnly}
      onAction={onAddHandler}
    >
      {entries.length === 0 ? (
        <p className="m-0 rounded-lg bg-[color:var(--color-tint-2)] px-4 py-3 text-sm text-[color:var(--color-muted)]">
          {GRADES_COPY.emptyGroup}
        </p>
      ) : (
        <SortableList<GradeEntry>
          items={entries}
          variant="row"
          itemClassName={styles.item}
          handleClassName={styles.tool}
          isDisabled={isReadOnly}
          getHandleLabel={getHandleLabel}
          renderItem={renderItemHandler}
          onReorder={onReorder}
        />
      )}
    </SheetGroup>
  );
};
