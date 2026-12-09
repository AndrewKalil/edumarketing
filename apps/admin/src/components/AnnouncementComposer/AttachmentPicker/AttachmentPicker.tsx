import { DocumentType } from "@edumarketing/domain";

import { DocumentPicker } from "~components";
import { ANNOUNCEMENTS_TABLE, AnnouncementField, DOCUMENT_TYPE_ORDER } from "~services";

import { ATTACHMENT_PICKER_COPY } from "./AttachmentPicker.constants";
import type { AttachmentPickerProps } from "./AttachmentPicker.types";

// An announcement can attach any existing document, or upload a new announcement attachment.
export const AttachmentPicker = (props: AttachmentPickerProps) => {
  const { announcementId, documentId } = props;

  return (
    <DocumentPicker
      label={ATTACHMENT_PICKER_COPY.label}
      tableName={ANNOUNCEMENTS_TABLE}
      rowId={announcementId}
      field={AnnouncementField.DocumentId}
      effectiveValue={documentId}
      documentType={DocumentType.AnnouncementAttachment}
      listedTypes={DOCUMENT_TYPE_ORDER}
    />
  );
};
