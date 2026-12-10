import { Modal } from "antd";

import { DialogDoneFooter, TextAreaField, TextField } from "~components";
import { HONOURS_TABLE, HonourField } from "~services";

import {
  HONOUR_DESCRIPTION_ROWS,
  HONOUR_DIALOG_COPY,
  HONOUR_DIALOG_MAX_WIDTH,
} from "./HonourDialog.constants";
import { useHonourDialog } from "./HonourDialog.hooks";
import { HonourDialogHeader } from "./HonourDialogHeader";
import { HonourFeaturedField } from "./HonourFeaturedField";
import { HonourPhotoField } from "./HonourPhotoField";
import { HonourYearField } from "./HonourYearField";
import { NewHonourForm } from "./NewHonourForm";
import type { HonourDialogProps } from "./HonourDialog.types";

// One honour, edited without leaving the list. Every field autosaves into my draft, so the only button is Done.
export const HonourDialog = (props: HonourDialogProps) => {
  const { entry, isCreating, isNewHonour, onClose, onCreate, onRestore } = props;
  const { honourId, yearSuggestions, featuredCount, featuredMax, isFeaturedBlocked, onArchiveHandler, onDeleteHandler } =
    useHonourDialog(props);

  return (
    <Modal
      open={entry !== null || isCreating}
      destroyOnHidden
      width={HONOUR_DIALOG_MAX_WIDTH}
      className="honour-dialog"
      title={
        <HonourDialogHeader
          entry={entry}
          isNewHonour={isNewHonour}
          onArchive={onArchiveHandler}
          onRestore={onRestore}
          onDelete={onDeleteHandler}
        />
      }
      onCancel={onClose}
      footer={<DialogDoneFooter onDone={onClose} />}
    >
      {entry === null && isCreating && <NewHonourForm suggestions={yearSuggestions} onCreate={onCreate} />}
      {entry && (
        <div key={honourId} className="flex min-w-0 flex-col gap-5">
          <TextField
            label={HONOUR_DIALOG_COPY.titleLabel}
            tableName={HONOURS_TABLE}
            rowId={entry.id}
            field={HonourField.Title}
            inputId={`honour-${entry.id}-${HonourField.Title}`}
            effectiveValue={entry.title}
            placeholder={HONOUR_DIALOG_COPY.titlePlaceholder}
            isRequired
          />
          <HonourYearField honour={entry} suggestions={yearSuggestions} />
          <TextAreaField
            label={HONOUR_DIALOG_COPY.descriptionLabel}
            tableName={HONOURS_TABLE}
            rowId={entry.id}
            field={HonourField.Description}
            inputId={`honour-${entry.id}-${HonourField.Description}`}
            effectiveValue={entry.description}
            placeholder={HONOUR_DIALOG_COPY.descriptionPlaceholder}
            rows={HONOUR_DESCRIPTION_ROWS}
          />
          <HonourPhotoField honour={entry} />
          <HonourFeaturedField
            honour={entry}
            featuredCount={featuredCount}
            featuredMax={featuredMax}
            isBlocked={isFeaturedBlocked}
          />
        </div>
      )}
    </Modal>
  );
};
