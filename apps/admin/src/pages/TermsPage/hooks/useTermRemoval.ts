import { createElement, useCallback, useRef } from "react";
import { ChangeOp } from "@edumarketing/domain";
import { message } from "antd";

import { UndoToast } from "~components";
import { useAutosaveRow, useInvalidateDraftData } from "~hooks";
import { useDraftStatus } from "~providers";
import { TERMS_TABLE, undoChange } from "~services";
import type { Term } from "~services";

import { QUEUED_DRAFT_ID, TERMS_PAGE_COPY, UNDO_TOAST_KEY, UNDO_TOAST_SECONDS } from "../TermsPage.constants";
import type { UseTermRemovalOptions } from "../TermsPage.types";

// Removing a term archives it (a live row) or deletes it (made in this draft). A toast offers Undo for a few seconds,
// which undoes that very change once it has been saved.
export const useTermRemoval = (options: UseTermRemovalOptions) => {
  const { newTermIds } = options;
  const { archiveRow, deleteRow, restoreRow } = useAutosaveRow();
  const { overlayChanges } = useDraftStatus();
  const invalidate = useInvalidateDraftData();
  const overlayChangesRef = useRef(overlayChanges);
  overlayChangesRef.current = overlayChanges;

  const onUndoHandler = useCallback(
    async (term: Term, op: ChangeOp) => {
      message.destroy(UNDO_TOAST_KEY);
      const removal = overlayChangesRef.current
        .filter((change) => change.tableName === TERMS_TABLE && change.rowId === term.id && change.op === `${op}`)
        .pop();
      if (removal !== undefined && removal.draftId !== QUEUED_DRAFT_ID) {
        try {
          await undoChange(removal.id);
        } catch {
          message.warning(TERMS_PAGE_COPY.undoFailed);
        }
        await invalidate();
        return;
      }
      // Not saved yet: an archive is simply restored; a delete has to wait for its save.
      if (op === ChangeOp.Archive) restoreRow({ tableName: TERMS_TABLE, rowId: term.id });
      else message.info(TERMS_PAGE_COPY.stillSaving);
    },
    [invalidate, restoreRow],
  );

  const onRemoveHandler = useCallback(
    (term: Term) => {
      const target = { tableName: TERMS_TABLE, rowId: term.id };
      const op = newTermIds.has(term.id) ? ChangeOp.Delete : ChangeOp.Archive;
      if (op === ChangeOp.Delete) deleteRow(target);
      else archiveRow(target);
      message.open({
        key: UNDO_TOAST_KEY,
        duration: UNDO_TOAST_SECONDS,
        content: createElement(UndoToast, { message: TERMS_PAGE_COPY.removed, onUndo: () => void onUndoHandler(term, op) }),
      });
    },
    [newTermIds, deleteRow, archiveRow, onUndoHandler],
  );

  return { onRemoveHandler };
};
