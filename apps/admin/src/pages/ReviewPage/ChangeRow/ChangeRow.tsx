import { ChangeOp } from "@edumarketing/domain";
import { formatDateTime } from "@kalortech/shared-logic";
import { Checkbox } from "antd";
import cn from "classnames";
import { ArrowRight } from "lucide-react";

import { DisabledReason } from "~components";

import { REVIEW_ROW_ID_PREFIX } from "../ReviewPage.constants";
import { CHANGE_ROW_COPY, CHANGE_ROW_ICON_SIZE, MOVED_TO_POSITION_COPY } from "./ChangeRow.constants";
import { useChangeRow } from "./ChangeRow.hooks";
import styles from "./ChangeRow.module.scss";
import { getDetailUsageNote, getFieldLabel, getMovedPosition } from "./ChangeRow.utils";
import { ChangeRowActions } from "./ChangeRowActions";
import { ChangeValue } from "./ChangeValue";
import { UnselectConfirm } from "./UnselectConfirm";
import type { ChangeRowProps } from "./ChangeRow.types";

// One field change: checkbox, what changed (old → new), who and when, and Undo / Restore to here.
export const ChangeRow = (props: ChangeRowProps) => {
  const { change, shared, isUndone = false } = props;
  const { authorLabel, canEditDraft, isBusy, rowNames, detailUsage, onConfirmUnselect, onCancelUnselect } = shared;
  const {
    isSelected,
    undoState,
    undoReason,
    unselectWarning,
    errorMessages,
    onToggleHandler,
    onUndoHandler,
    onRestoreHandler,
  } = useChangeRow(props);
  const movedPosition = getMovedPosition(change);
  const detailUsageNote = isUndone ? null : getDetailUsageNote(change, detailUsage);

  return (
    <li
      id={`${REVIEW_ROW_ID_PREFIX}${change.id}`}
      tabIndex={-1}
      className={cn(styles.row, isUndone && styles.undone, errorMessages.length > 0 && styles.failed)}
    >
      {isUndone ? null : (
        <Checkbox checked={isSelected} aria-label={CHANGE_ROW_COPY.select} onChange={onToggleHandler} />
      )}
      <div className={styles.body}>
        <div className={styles.title}>
          <strong>{movedPosition === null ? getFieldLabel(change) : MOVED_TO_POSITION_COPY(movedPosition)}</strong>
          {change.op === `${ChangeOp.Update}` && movedPosition === null ? (
            <span className={styles.values}>
              <ChangeValue value={change.oldValue} field={change.field} rowNames={rowNames} />
              <ArrowRight size={CHANGE_ROW_ICON_SIZE} aria-label="changed to" />
              <ChangeValue value={change.newValue} field={change.field} rowNames={rowNames} />
            </span>
          ) : null}
        </div>
        {detailUsageNote ? <span className={styles.meta}>{detailUsageNote}</span> : null}
        <span className={styles.meta}>
          {`${authorLabel} · ${formatDateTime(change.createdAt)}${isUndone ? ` · ${CHANGE_ROW_COPY.undone}` : ""}`}
        </span>
        {errorMessages.map((message) => (
          <p key={message} role="alert" className={styles.error}>
            {message}
          </p>
        ))}
        {unselectWarning ? (
          <UnselectConfirm warning={unselectWarning} onConfirm={onConfirmUnselect} onCancel={onCancelUnselect} />
        ) : null}
      </div>
      {canEditDraft && !isUndone ? (
        <DisabledReason reason={undoReason ?? undefined} isAlignedEnd>
          <ChangeRowActions
            canUndo={undoState.canUndo}
            isDisabled={isBusy}
            onUndo={onUndoHandler}
            onRestore={onRestoreHandler}
          />
        </DisabledReason>
      ) : null}
    </li>
  );
};
