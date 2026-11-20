import { Button, Popconfirm, Tooltip } from "antd";
import { CheckCheck, CornerUpLeft, CloudUpload, ListChecks, Send, Trash2, Undo2 } from "lucide-react";

import { REVIEW_COPY } from "../ReviewPage.constants";
import { REVIEW_TOP_BAR_COPY, REVIEW_TOP_BAR_ICON_SIZE } from "./ReviewTopBarActions.constants";
import type { ReviewTopBarActionsProps } from "./ReviewTopBarActions.types";

// The review screen's actions live in the topbar so they never scroll away: select, check, undo, publish.
// A reviewing admin also gets Send back and Discard; everyone else gets Submit instead of Publish.
export const ReviewTopBarActions = (props: ReviewTopBarActionsProps) => {
  const {
    canPublish,
    isAllSelected,
    selectedCount,
    publishLabel,
    blockedReason,
    hasPublishErrors,
    isChecking,
    isPublishing,
    isLifecyclePending,
    canUndoAll,
    isWorking,
    undoAllTitle,
    onSelectAll,
    onValidate,
    onPublish,
    onUndoAll,
    onSubmit,
    onSendBack,
    onDiscard,
  } = props;

  const hasSelection = selectedCount > 0;
  const isPublishDisabled = blockedReason !== null || hasPublishErrors;
  const publishTooltip = blockedReason ?? (hasPublishErrors ? REVIEW_COPY.checkFirst : publishLabel);

  return (
    <div className="flex items-center gap-1">
      <Tooltip title={REVIEW_TOP_BAR_COPY.selectAll} placement="bottomRight">
        <span>
          <Button
            type="text"
            disabled={isAllSelected}
            icon={<ListChecks size={REVIEW_TOP_BAR_ICON_SIZE} />}
            aria-label={REVIEW_TOP_BAR_COPY.selectAll}
            onClick={onSelectAll}
          />
        </span>
      </Tooltip>
      {canPublish && hasSelection ? (
        <Tooltip title={REVIEW_TOP_BAR_COPY.check} placement="bottomRight">
          <span>
            <Button
              type="text"
              disabled={blockedReason !== null}
              loading={isChecking}
              icon={<CheckCheck size={REVIEW_TOP_BAR_ICON_SIZE} />}
              aria-label={REVIEW_TOP_BAR_COPY.check}
              onClick={onValidate}
            />
          </span>
        </Tooltip>
      ) : null}
      {canUndoAll && hasSelection ? (
        <Popconfirm
          title={undoAllTitle}
          okText={REVIEW_TOP_BAR_COPY.undoAllConfirm}
          cancelText={REVIEW_TOP_BAR_COPY.undoAllCancel}
          placement="bottomRight"
          onConfirm={onUndoAll}
        >
          <Tooltip title={REVIEW_TOP_BAR_COPY.undoAll} placement="bottomRight">
            <span>
              <Button
                type="text"
                disabled={isWorking}
                icon={<Undo2 size={REVIEW_TOP_BAR_ICON_SIZE} />}
                aria-label={REVIEW_TOP_BAR_COPY.undoAll}
              />
            </span>
          </Tooltip>
        </Popconfirm>
      ) : null}
      {onSendBack ? (
        <Tooltip title={REVIEW_TOP_BAR_COPY.sendBack} placement="bottomRight">
          <Button
            type="text"
            disabled={isLifecyclePending}
            icon={<CornerUpLeft size={REVIEW_TOP_BAR_ICON_SIZE} />}
            aria-label={REVIEW_TOP_BAR_COPY.sendBack}
            onClick={onSendBack}
          />
        </Tooltip>
      ) : null}
      {onDiscard ? (
        <Tooltip title={REVIEW_TOP_BAR_COPY.discard} placement="bottomRight">
          <Button
            type="text"
            danger
            disabled={isLifecyclePending}
            icon={<Trash2 size={REVIEW_TOP_BAR_ICON_SIZE} />}
            aria-label={REVIEW_TOP_BAR_COPY.discard}
            onClick={onDiscard}
          />
        </Tooltip>
      ) : null}
      {canPublish ? (
        <Tooltip title={publishTooltip} placement="bottomRight">
          <span>
            <Button
              type="primary"
              disabled={isPublishDisabled}
              loading={isPublishing}
              icon={<CloudUpload size={REVIEW_TOP_BAR_ICON_SIZE} />}
              aria-label={publishLabel}
              onClick={onPublish}
            />
          </span>
        </Tooltip>
      ) : (
        <Tooltip title={blockedReason ?? REVIEW_TOP_BAR_COPY.submit} placement="bottomRight">
          <span>
            <Button
              type="primary"
              disabled={blockedReason !== null || !onSubmit}
              icon={<Send size={REVIEW_TOP_BAR_ICON_SIZE} />}
              aria-label={REVIEW_TOP_BAR_COPY.submit}
              onClick={onSubmit}
            />
          </span>
        </Tooltip>
      )}
    </div>
  );
};
