import { Button } from "antd";

import { DiscardDraftModal, SendBackModal, SubmitModal } from "~components";
import { isHiddenChange } from "~utils";

import { ChangeGroup } from "./ChangeGroup";
import { ChangeRow } from "./ChangeRow";
import { DroppedChangesNote } from "./DroppedChangesNote";
import { useReviewPage } from "./hooks";
import { RestoreModal, RESTORE_MODAL_MAX_LINES, getRestoreLines } from "./RestoreModal";
import { ReviewerHeader } from "./ReviewerHeader";
import { DISCARD_REVIEW_COPY, REVIEW_COPY, REVIEW_STATUS_COMPONENTS } from "./ReviewPage.constants";
import styles from "./ReviewPage.module.scss";
import {
  formatAlsoIncluding,
  formatChangeCount,
  getReviewStatusKind,
  groupChangesNewestFirst,
  sortChangesNewestFirst,
} from "./ReviewPage.utils";
import { ValidationSummary } from "./ValidationSummary";

// Everything that changed, grouped by item, before anything goes live. Admins publish the selection; others submit it.
export const ReviewPage = () => {
  const {
    review,
    isLoading,
    isError,
    isReviewer,
    isNotWaiting,
    pendingChanges,
    undoneChanges,
    shared,
    summaryItems,
    addedCount,
    isUndoneShown,
    restoreTarget,
    restorePreview,
    isWorking,
    onToggleUndoneHandler,
    onRestoreConfirmHandler,
    onRestoreCancelHandler,
    onGoToChangeHandler,
    isLifecyclePending,
    isSubmitOpen,
    isSendBackOpen,
    isDiscardOpen,
    onSubmitCancelHandler,
    onSubmitConfirmHandler,
    onSendBackCancelHandler,
    onSendBackConfirmHandler,
    onDiscardCancelHandler,
    onDiscardConfirmHandler,
  } = useReviewPage();

  const statusKind = getReviewStatusKind({
    isLoading,
    isError,
    isEmpty: pendingChanges.length === 0,
    isNotWaiting,
  });
  if (statusKind !== null) {
    const Status = REVIEW_STATUS_COMPONENTS[statusKind];
    return <Status />;
  }

  const discardBody = `This discards ${formatChangeCount(pendingChanges.length)}${review?.ownerName ? ` from ${review.ownerName}` : ""}. The published site is not affected.`;
  const restoreLines = getRestoreLines({ changes: restorePreview, limit: RESTORE_MODAL_MAX_LINES });

  return (
    <div className={styles.page}>
      {isReviewer && review ? <ReviewerHeader ownerName={review.ownerName} note={review.submitNote} /> : null}
      {review && !isReviewer ? <DroppedChangesNote draftId={review.draftId} /> : null}
      {summaryItems.length > 0 ? (
        <ValidationSummary items={summaryItems} onGoToChange={onGoToChangeHandler} />
      ) : null}
      {undoneChanges.length > 0 ? (
        <div className={styles.toolbar}>
          <Button type="link" onClick={onToggleUndoneHandler}>
            {isUndoneShown ? REVIEW_COPY.hideUndone : REVIEW_COPY.showUndone}
          </Button>
        </div>
      ) : null}
      {addedCount > 0 ? (
        <p role="status" className={styles.notice}>
          {formatAlsoIncluding(addedCount)}
        </p>
      ) : null}
      <div className={styles.list}>
        {groupChangesNewestFirst(pendingChanges).map((group) => (
          <ChangeGroup key={`${group.tableName}:${group.rowId}`} group={group} shared={shared} />
        ))}
      </div>
      {isUndoneShown && undoneChanges.length > 0 ? (
        <section className={styles.undone}>
          <h2 className={styles.undoneHeading}>{REVIEW_COPY.undoneHeading}</h2>
          <ul className={styles.undoneList}>
            {sortChangesNewestFirst(undoneChanges.filter((change) => !isHiddenChange(change))).map((change) => (
              <ChangeRow key={change.id} change={change} shared={shared} isUndone />
            ))}
          </ul>
        </section>
      ) : null}
      <SubmitModal
        isOpen={isSubmitOpen}
        isPending={isLifecyclePending}
        onConfirm={onSubmitConfirmHandler}
        onCancel={onSubmitCancelHandler}
      />
      <SendBackModal
        isOpen={isSendBackOpen}
        ownerName={review?.ownerName ?? null}
        isPending={isLifecyclePending}
        onConfirm={onSendBackConfirmHandler}
        onCancel={onSendBackCancelHandler}
      />
      <DiscardDraftModal
        isOpen={isDiscardOpen}
        title={DISCARD_REVIEW_COPY.title}
        body={discardBody}
        confirmLabel={DISCARD_REVIEW_COPY.confirm}
        isPending={isLifecyclePending}
        onConfirm={onDiscardConfirmHandler}
        onCancel={onDiscardCancelHandler}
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
