import { Tooltip } from "antd";
import cn from "classnames";
import { EyeOff, Plus } from "lucide-react";

import { DivisionAvatar, DivisionAvatarSize } from "../DivisionAvatar";
import { DIVISION_ADD_BUTTONS, DIVISION_ADD_ICON_SIZE, DIVISION_ICON_SIZE, DIVISIONS_COPY } from "../DivisionsSection.constants";
import { useDivisionNode } from "./DivisionNode.hooks";
import styles from "./DivisionNode.module.scss";
import type { DivisionNodeProps } from "./DivisionNode.types";

// One card of the chart; a click opens it. On hover or keyboard focus a plus shows on each side to add a division
// above, beside or under it. Every card is the same size; long text ends in an ellipsis.
export const DivisionNode = (props: DivisionNodeProps) => {
  const { view, isSelected, isReadOnly } = props;
  const { division, leader, photoMediaId, isLedByParentLeader, gradeRangeLabel } = view;
  const { onEditHandler, onAddClickHandler } = useDivisionNode(props);

  return (
    <div className={styles.node}>
      <button
        type="button"
        className={cn(styles.card, isSelected && styles.selected)}
        onClick={onEditHandler}
      >
        {!isLedByParentLeader && <DivisionAvatar name={leader?.name ?? null} imageMediaId={photoMediaId} size={DivisionAvatarSize.Card} />}
        <span className={cn(styles.line, "text-sm font-semibold text-[color:var(--color-ink)]")}>{division.name}</span>
        {isLedByParentLeader && leader ? (
          <span className="flex w-full flex-col text-xs text-[color:var(--color-muted)]">
            <span className={styles.line}>{DIVISIONS_COPY.ledBy(leader.name)}</span>
            {gradeRangeLabel && <span className={styles.line}>{gradeRangeLabel}</span>}
          </span>
        ) : (
          <span className="flex w-full flex-col text-xs">
            {division.leaderTitle && <span className={cn(styles.line, "text-[color:var(--color-muted)]")}>{division.leaderTitle}</span>}
            {leader ? (
              <span className={cn(styles.line, "text-[color:var(--color-ink)]")}>{leader.name}</span>
            ) : (
              <span className="font-medium text-[color:var(--color-warning)]">{DIVISIONS_COPY.needsLeader}</span>
            )}
          </span>
        )}
        {!division.showOnSite && (
          <span className="flex items-center gap-1 text-xs text-[color:var(--color-muted)]">
            <EyeOff size={DIVISION_ADD_ICON_SIZE} aria-hidden="true" />
            {DIVISIONS_COPY.hidden}
          </span>
        )}
      </button>
      {!isReadOnly &&
        DIVISION_ADD_BUTTONS.map((button) => (
          <Tooltip key={button.position} title={button.label(division.name)}>
            <button
              type="button"
              data-position={button.position}
              aria-label={button.label(division.name)}
              className={cn(styles.add, styles[button.position], button.isPrimary && styles.primary)}
              onClick={onAddClickHandler}
            >
              <Plus size={DIVISION_ICON_SIZE} aria-hidden="true" />
            </button>
          </Tooltip>
        ))}
    </div>
  );
};
