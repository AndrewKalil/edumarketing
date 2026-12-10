import { useCallback, useMemo, useState } from "react";
import { Modal } from "antd";
import { useSearchParams } from "react-router-dom";

import { DOCUMENT_EDIT_PARAM, DOCUMENT_ID_SEPARATOR, DOCUMENT_SETUP_PARAM } from "~constants";
import { useAutosaveRow, useDocumentModalParams, useDocumentOverlay } from "~hooks";
import { DOCUMENTS_TABLE } from "~services";

import { DOCUMENT_SETUP_DIALOG_COPY } from "./DocumentSetupDialog.constants";

// One task per uploaded document (?setup=) or a single document to edit (?edit=).
export const useDocumentSetupDialog = () => {
  const [searchParams] = useSearchParams();
  const { entries } = useDocumentOverlay();
  const { deleteRow } = useAutosaveRow();
  const { openEdit, close } = useDocumentModalParams();
  const [taskIndex, setTaskIndex] = useState(0);

  const setupIds = useMemo(
    () => (searchParams.get(DOCUMENT_SETUP_PARAM) ?? "").split(DOCUMENT_ID_SEPARATOR).filter(Boolean),
    [searchParams],
  );
  const editId = searchParams.get(DOCUMENT_EDIT_PARAM);

  // Ids that no longer exist (removed or deleted) drop out of the queue.
  const queue = useMemo(
    () => setupIds.filter((id) => entries.some((entry) => entry.document.id === id)),
    [setupIds, entries],
  );
  const isSetup = setupIds.length > 0;
  const currentIndex = Math.min(taskIndex, Math.max(queue.length - 1, 0));
  const currentId = isSetup ? (queue[currentIndex] ?? null) : editId;
  const entry = entries.find((candidate) => candidate.document.id === currentId) ?? null;
  const isLast = currentIndex >= queue.length - 1;

  const onNextHandler = useCallback(() => {
    if (isLast) {
      close();
      setTaskIndex(0);
      return;
    }
    setTaskIndex(currentIndex + 1);
  }, [isLast, close, currentIndex]);

  const onBackHandler = useCallback(() => setTaskIndex(Math.max(currentIndex - 1, 0)), [currentIndex]);

  const onCloseHandler = useCallback(() => {
    close();
    setTaskIndex(0);
  }, [close]);

  const onRemoveUploadHandler = useCallback(() => {
    if (currentId === null) return;
    Modal.confirm({
      title: DOCUMENT_SETUP_DIALOG_COPY.removeTitle,
      content: DOCUMENT_SETUP_DIALOG_COPY.removeContent,
      okText: DOCUMENT_SETUP_DIALOG_COPY.removeOk,
      cancelText: DOCUMENT_SETUP_DIALOG_COPY.cancel,
      okButtonProps: { danger: true },
      // After the confirm has closed, so the dialog behind it never unmounts at the same time (stuck scroll lock).
      afterClose: () => {
        deleteRow({ tableName: DOCUMENTS_TABLE, rowId: currentId });
        if (queue.length <= 1) close();
      },
    });
  }, [currentId, deleteRow, queue.length, close]);

  return {
    isOpen: entry !== null,
    isSetup,
    entry,
    stepLabel: DOCUMENT_SETUP_DIALOG_COPY.step(currentIndex + 1, queue.length),
    hasBack: currentIndex > 0,
    isLast,
    onNextHandler,
    onBackHandler,
    onCloseHandler,
    onRemoveUploadHandler,
    onDuplicatedHandler: openEdit,
  };
};
