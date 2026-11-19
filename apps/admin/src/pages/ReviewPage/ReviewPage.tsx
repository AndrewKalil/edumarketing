import { groupChangesByItem } from "@edumarketing/domain";
import { Button } from "antd";

import { DiscardDraftModal, SendBackModal, SubmitModal } from "~components";

import { ChangeGroup } from "./ChangeGroup";
import { ChangeRow } from "./ChangeRow";
import { useReviewPage } from "./hooks";
import { PublishBar } from "./PublishBar";
import { RestoreModal, RESTORE_MODAL_MAX_LINES, getRestoreLines } from "./RestoreModal";
import { ReviewerHeader } from "./ReviewerHeader";
import { DISCARD_REVIEW_COPY, REVIEW_COPY, REVIEW_STATUS_COMPONENTS } from "./ReviewPage.constants";
import styles from "./ReviewPage.module.scss";
import { formatAlsoIncluding, formatChangeCount, getReviewStatusKind } from "./ReviewPage.utils";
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
    isLifecyclePending,
    isSubmitOpen,
    isSendBackOpen,
    isDiscardOpen,
    onSubmitOpenHandler,
    onSubmitCancelHandler,
    onSubmitConfirmHandler,
    onSendBackOpenHandler,
    onSendBackCancelHandler,
    onSendBackConfirmHandler,
    onDiscardOpenHandler,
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
        isLifecyclePending={isLifecyclePending}
        onValidate={onValidateHandler}
        onPublish={onPublishHandler}
        onSubmit={isReviewer ? undefined : onSubmitOpenHandler}
        onSendBack={isReviewer ? onSendBackOpenHandler : undefined}
        onDiscard={isReviewer ? onDiscardOpenHandler : undefined}
      />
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
