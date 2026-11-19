import { Button } from "antd";

import { SelectField } from "~components";
import { useIsReadOnly } from "~providers";
import { ANNOUNCEMENTS_TABLE, AnnouncementField } from "~services";

import { ATTACHMENT_PICKER_COPY } from "./AttachmentPicker.constants";
import { useAttachmentPicker } from "./AttachmentPicker.hooks";
import { NewAttachmentEditor } from "./NewAttachmentEditor";
import type { AttachmentPickerProps } from "./AttachmentPicker.types";

export const AttachmentPicker = (props: AttachmentPickerProps) => {
  const { announcementId, documentId } = props;
  const { documentOptions, newDocument, onUploadNewHandler, onRemoveHandler } = useAttachmentPicker(props);
  const isReadOnly = useIsReadOnly();

  return (
    <div className="flex flex-col gap-3">
      <SelectField<string>
        label={ATTACHMENT_PICKER_COPY.label}
        tableName={ANNOUNCEMENTS_TABLE}
        rowId={announcementId}
        field={AnnouncementField.DocumentId}
        effectiveValue={documentId}
        options={documentOptions}
        placeholder={ATTACHMENT_PICKER_COPY.placeholder}
      />
      {!isReadOnly && (
        <div className="flex flex-wrap gap-2">
          <Button onClick={onUploadNewHandler}>{ATTACHMENT_PICKER_COPY.uploadNew}</Button>
          {documentId !== null && <Button onClick={onRemoveHandler}>{ATTACHMENT_PICKER_COPY.remove}</Button>}
        </div>
      )}
      {newDocument !== null && <NewAttachmentEditor document={newDocument} />}
    </div>
  );
};
