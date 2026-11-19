import { groupChangesByItem } from "@edumarketing/domain";
import { Button } from "antd";

import { ChangeGroup } from "./ChangeGroup";
import { ChangeRow } from "./ChangeRow";
import { useReviewPage } from "./hooks";
import { PublishBar } from "./PublishBar";
import { RestoreModal, RESTORE_MODAL_MAX_LINES, getRestoreLines } from "./RestoreModal";
import { REVIEW_COPY, REVIEW_STATUS_COMPONENTS } from "./ReviewPage.constants";
import styles from "./ReviewPage.module.scss";
import { formatAlsoIncluding, getReviewStatusKind } from "./ReviewPage.utils";
import { ValidationSummary } from "./ValidationSummary";

// Everything that changed, grouped by item, before anything goes live. Admins publish the selection; others submit it.
export const ReviewPage = () => {
  const {
    isLoading,
    isError,
    pendingChanges,
    undoneChanges,
    shared,
    summaryItems,
    addedCount,
    isUndoneShown,
    restoreTarget,
    restorePreview,
    isWorking,
    isChecking,
    isPublishing,
    blockedReason,
    canPublish,
    selectionSummary,
    publishLabel,
    onSelectAllHandler,
    onToggleUndoneHandler,
    onRestoreConfirmHandler,
    onRestoreCancelHandler,
    onValidateHandler,
    onPublishHandler,
    onGoToChangeHandler,
  } = useReviewPage();

  const statusKind = getReviewStatusKind({ isLoading, isError, isEmpty: pendingChanges.length === 0 });
  if (statusKind !== null) {
    const Status = REVIEW_STATUS_COMPONENTS[statusKind];
    return <Status />;
  }

  const restoreLines = getRestoreLines({ changes: restorePreview, limit: RESTORE_MODAL_MAX_LINES });

  return (
    <div className={styles.page}>
      {summaryItems.length > 0 ? (
        <ValidationSummary items={summaryItems} onGoToChange={onGoToChangeHandler} />
      ) : null}
      <div className={styles.toolbar}>
        <Button type="link" onClick={onSelectAllHandler}>
          {REVIEW_COPY.selectAll}
        </Button>
        {undoneChanges.length > 0 ? (
          <Button type="link" onClick={onToggleUndoneHandler}>
            {isUndoneShown ? REVIEW_COPY.hideUndone : REVIEW_COPY.showUndone}
          </Button>
        ) : null}
      </div>
      {addedCount > 0 ? (
        <p role="status" className={styles.notice}>
          {formatAlsoIncluding(addedCount)}
        </p>
      ) : null}
      <div className={styles.list}>
        {groupChangesByItem(pendingChanges).map((group) => (
          <ChangeGroup key={`${group.tableName}:${group.rowId}`} group={group} shared={shared} />
        ))}
      </div>
      {isUndoneShown && undoneChanges.length > 0 ? (
        <section className={styles.undone}>
          <h2 className={styles.undoneHeading}>{REVIEW_COPY.undoneHeading}</h2>
          <ul className={styles.undoneList}>
            {undoneChanges.map((change) => (
              <ChangeRow key={change.id} change={change} shared={shared} isUndone />
            ))}
          </ul>
        </section>
      ) : null}
      <PublishBar
        summary={selectionSummary}
        publishLabel={publishLabel}
        canPublish={canPublish}
        blockedReason={blockedReason}
        isChecking={isChecking}
        isPublishing={isPublishing}
        onValidate={onValidateHandler}
        onPublish={onPublishHandler}
      />
      <RestoreModal
        isOpen={restoreTarget !== null}
        lines={restoreLines.lines}
        hiddenCount={restoreLines.hiddenCount}
        totalCount={restorePreview.length}
        isPending={isWorking}
        onConfirm={onRestoreConfirmHandler}
        onCancel={onRestoreCancelHandler}
      />
    </div>
  );
};
